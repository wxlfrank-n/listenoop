import {useCallback, useEffect, useRef, useState} from 'react';
import PlayIcon from '../assets/icons/play.svg?react';
import PauseIcon from '../assets/icons/pause.svg?react';
import PrevIcon from '../../../listenoop-web/src/assets/icons/prev.svg?react';
import NextIcon from '../../../listenoop-web/src/assets/icons/next.svg?react';
import SkipBackIcon from '../../../listenoop-web/src/assets/icons/skip-back.svg?react';
import SkipForwardIcon from '../../../listenoop-web/src/assets/icons/skip-forward.svg?react';
import {dictionaryFor, translate} from '../../../listenoop-web/src/i18n/translations';
import {I18nContext as AppI18nContext} from '../../../listenoop-web/src/i18n/useI18n';
import {RepsStepper} from '../../../listenoop-web/src/components/RepsStepper';
import '../../../listenoop-web/src/components/NowPlaying.css';
import '../../../listenoop-web/src/components/PlayerControls.css';
import {ListeningLoopIcon} from './ListeningLoopIcon';
import {DEFAULT_CONFIG, useConfig} from '../config';
import {useT} from '../i18n';
import {aboutSample, sampleUrl} from '../sample';
import type {ClipPlayRequest, SwipeDirection} from '../types';
import {editClipGrouping} from '../utils/swipe';
import {SpeedControl} from './SpeedControl';
import {StackedWaveform, type StackedWaveformProps} from './StackedWaveform';

const {minClipLength} = DEFAULT_CONFIG;

interface SampleRange {
  start: number;
  end: number;
  remaining: number;
  onComplete?: () => void;
  onRepeat?: () => void;
}

export function AboutClipDemo({
  playbackSpeed,
  onPlaybackSpeedChange,
  onEdit,
  onListen,
  frontPage = false,
}: {
  frontPage?: boolean;
  playbackSpeed: number;
  onPlaybackSpeedChange: (speed: number) => void;
  onEdit: (action: 'merge' | 'split') => void;
  onListen: () => void;
}) {
  const {
    config: {clipReplayMode, language, repetitions: defaultRepetitions, skipSeconds},
  } = useConfig();
  const t = useT();
  const messages = dictionaryFor(language);
  const [repetitions, setRepetitions] = useState<number>(defaultRepetitions);
  const {clips: sampleClips, sourceStart: sampleStart, waveform: sampleWaveform} =
    aboutSample;
  const sampleEnd = sampleWaveform.duration;
  const audioRef = useRef<HTMLAudioElement>(null);
  const range = useRef<SampleRange | null>(null);
  const [clips, setClips] = useState(sampleClips);
  const [activeClip, setActiveClip] = useState(-1);
  const [request, setRequest] = useState<ClipPlayRequest>();
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      range.current = null;
      audio?.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.preservesPitch = true;
    audio.defaultPlaybackRate = playbackSpeed;
    audio.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  const getCurrentTime = useCallback(
    () => Math.max(0, (audioRef.current?.currentTime ?? sampleStart) - sampleStart),
    [sampleStart],
  );

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = sampleStart + Math.max(0, Math.min(sampleEnd, time));
    setCurrentTime(Math.max(0, audio.currentTime - sampleStart));
  }, [sampleEnd, sampleStart]);

  const stop = useCallback(() => {
    const current = range.current;
    range.current = null;
    audioRef.current?.pause();
    setPlaying(false);
    current?.onComplete?.();
  }, []);

  const startAudio = useCallback(
    (audio: HTMLAudioElement, current: SampleRange) => {
      void audio.play().catch((error: unknown) => {
        if (range.current !== current) return;
        stop();
        if (!(error instanceof DOMException && error.name === 'AbortError')) {
          setFailed(true);
        }
      });
    },
    [stop],
  );

  const playRange = useCallback<StackedWaveformProps['onPlayRange']>(
    (
      start,
      end,
      count,
      onComplete,
      onRepeat,
      _stopAfterClip,
      initialTime = start,
    ) => {
      const audio = audioRef.current;
      if (!audio || end <= start) return;
      const resume =
        clipReplayMode === 'current' ||
        (clipReplayMode === 'smart' &&
          end - start > Math.min(3 * minClipLength, 1));
      const next = {start, end, remaining: count, onComplete, onRepeat};
      setFailed(false);
      range.current = next;
      seek(
        resume && initialTime >= start && initialTime < end
          ? initialTime
          : start,
      );
      startAudio(audio, next);
    },
    [clipReplayMode, seek, startAudio],
  );

  const finishPass = useCallback(() => {
    const audio = audioRef.current;
    const current = range.current;
    if (!audio || !current) return;
    if (current.remaining > 1) {
      current.remaining--;
      audio.pause();
      seek(current.start);
      current.onRepeat?.();
      startAudio(audio, current);
      return;
    }
    stop();
    seek(current.end);
  }, [seek, startAudio, stop]);

  const updatePlayback = useCallback(() => {
    const audio = audioRef.current;
    const current = range.current;
    if (!audio || !current || audio.paused || audio.seeking) return;
    if (audio.currentTime - sampleStart >= current.end) finishPass();
    else setCurrentTime(Math.max(0, audio.currentTime - sampleStart));
  }, [finishPass, sampleStart]);

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    const tick = () => {
      updatePlayback();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, updatePlayback]);

  function editClip(index: number, direction: SwipeDirection, target?: number) {
    const result = editClipGrouping(
      clips,
      index,
      direction,
      minClipLength,
      target,
    );
    const clip = result?.clips?.[result.activeClip];
    if (!result?.clips || !clip) return;
    setClips(result.clips);
    onEdit(result.clips.length > clips.length ? 'split' : 'merge');
    setActiveClip(result.activeClip);
    setRequest((previous) => ({
      clip,
      repetitions,
      nonce: (previous?.nonce ?? 0) + 1,
    }));
  }

  const selectedIndex = Math.max(0, activeClip);
  const canSplit = frontPage && Boolean(editClipGrouping(clips, selectedIndex, 'up', minClipLength));

  const waveformProps = {
    waveform: sampleWaveform,
    displayClips: clips,
    currentTime,
    onSeek: seek,
    onPlayRange: playRange,
    onStopPlayback: stop,
    activeClip,
    onActiveClipChange: setActiveClip,
    onSwipeClip: editClip,
    clipPlayRequest: request,
    minClipLength,
    getCurrentTime,
    repetitions,
    playing,
  };

  const jumpTo = (time: number) => {
    const position = Math.max(0, Math.min(sampleEnd, time));
    if (playing && position < sampleEnd) {
      playRange(position, sampleEnd, 1);
    } else {
      stop();
      seek(position);
    }
  };

  const duration = t('about.demo.duration', {
    seconds: sampleEnd.toLocaleString(language, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
  });
  const playButton = (
    <button
      type="button"
      className="control-btn control-btn--play"
      aria-label={t(playing ? 'about.demo.pause' : 'about.demo.play')}
      onClick={() => {
        if (playing) stop();
        else playRange(currentTime < sampleEnd ? currentTime : 0, sampleEnd, 1);
      }}
    >
      {playing ? <PauseIcon width={22} height={22} aria-hidden="true" /> : <PlayIcon width={22} height={22} aria-hidden="true" />}
    </button>
  );

  return (
    <div
      className={frontPage ? 'about-demo about-demo--front-page' : 'about-demo'}
      role="group"
      aria-label={t('about.demo.player')}
    >
      <audio
        ref={audioRef}
        src={sampleUrl}
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          onListen();
        }}
        onPause={() => {
          if (!range.current) setPlaying(false);
        }}
        onTimeUpdate={updatePlayback}
        onSeeked={() => setCurrentTime(getCurrentTime())}
        onEnded={(event) => {
          if (event.currentTarget.ended) finishPass();
        }}
        onError={() => {
          stop();
          setFailed(true);
        }}
      />
      {frontPage ? (
        <div className="now-playing">
          <div className="now-playing__art" aria-hidden="true">
            <ListeningLoopIcon size="100%" />
          </div>
          <div className="now-playing__info">
            <strong className="now-playing__title">{t('about.demo.sample')}</strong>
            <span className="now-playing__meta">{duration}</span>
          </div>
        </div>
      ) : (
        <div className="about-demo__header">
          <strong>{t('about.demo.sample')}</strong>
          <span>{duration}</span>
        </div>
      )}
      <div className="about-demo__waveform">
        <StackedWaveform {...waveformProps} />
      </div>
      <div className={frontPage ? 'player-controls' : 'about-demo__controls'}>
        {frontPage && (
          <>
            <AppI18nContext.Provider value={messages}>
              <RepsStepper value={repetitions} onChange={setRepetitions} showLabel={false} />
            </AppI18nContext.Provider>
            <button type="button" className="control-btn" aria-label={translate(messages, 'player.backToStart')} onClick={() => jumpTo(0)}>
              <PrevIcon width={20} height={20} aria-hidden="true" />
            </button>
            <button type="button" className="control-btn control-btn--skip" aria-label={translate(messages, 'player.backSeconds', {seconds: skipSeconds})} onClick={() => jumpTo(getCurrentTime() - skipSeconds)}>
              <SkipBackIcon width={32} height={32} aria-hidden="true" />
              <span className="control-btn__label" aria-hidden="true">{skipSeconds}</span>
            </button>
          </>
        )}
        {playButton}
        {frontPage && (
          <>
            <button type="button" className="control-btn control-btn--skip" aria-label={translate(messages, 'player.forwardSeconds', {seconds: skipSeconds})} onClick={() => jumpTo(getCurrentTime() + skipSeconds)}>
              <SkipForwardIcon width={32} height={32} aria-hidden="true" />
              <span className="control-btn__label" aria-hidden="true">{skipSeconds}</span>
            </button>
            <button type="button" className="control-btn" aria-label={translate(messages, 'player.skipToEnd')} onClick={() => jumpTo(sampleEnd)}>
              <NextIcon width={20} height={20} aria-hidden="true" />
            </button>
          </>
        )}
        <SpeedControl
          value={playbackSpeed}
          onChange={onPlaybackSpeedChange}
          disabled={playing && !frontPage}
        />
      </div>
      {frontPage && (
        <div className="promotion-demo-edits">
          <button type="button" className="about-capsule" disabled={clips.length < 2} onClick={() => editClip(selectedIndex, 'down')}>
            {t('about.replay.merge')}
          </button>
          <button type="button" className="about-capsule" disabled={!canSplit} onClick={() => editClip(selectedIndex, 'up')}>
            {t('about.replay.split')}
          </button>
        </div>
      )}
      {!frontPage && <DemoAudioCredit />}
      {failed && <p role="alert">{t('about.demo.error')}</p>}
    </div>
  );
}

export function DemoAudioCredit() {
  return (
    <small className="promotion-audio-credit">
      <a href="https://commons.wikimedia.org/wiki/File:En-AWNB-2008-09-17-0500.ogg">Audio Wikinews Brief</a>
      {' · Kamnet and Wikinews contributors · '}
      <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>
      {' · excerpt'}
    </small>
  );
}
