import type {CSSProperties, PointerEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {useT} from '../i18n';
import example from './aboutReplayData.json';
import './AboutReplayExample.css';

const audioUrl = `${import.meta.env.BASE_URL}music/about-replay.wav`;
const lastClip = example.lastStart / example.duration;
const waveformStyle = {
  '--first-end': `${100 * example.firstEnd / example.duration}%`,
  '--last-start': `${100 * lastClip}%`,
} as CSSProperties;

type Scope = 'whole' | 'short';

export function AboutReplayExample() {
  const t = useT();
  const audioRef = useRef<HTMLAudioElement>(null);
  const swipeStart = useRef<{id: number; x: number; y: number} | null>(null);
  const suppressClick = useRef(false);
  const [scope, setScope] = useState<Scope>('short');
  const [playingClip, setPlayingClip] = useState<string | null>(null);
  const frame = useRef(0);
  const activePlayback = useRef<{key: string; remaining: number} | null>(null);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(example.lastStart);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      activePlayback.current = null;
      cancelAnimationFrame(frame.current);
      audio?.pause();
    };
  }, []);

  function chooseScope(next: Scope) {
    if (next === scope) return;
    stopPlayback();
    setScope(next);
    setTime(next === 'short' ? example.lastStart : 0);
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    swipeStart.current = {id: event.pointerId, x: event.clientX, y: event.clientY};
    if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId);
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    if (start?.id !== event.pointerId) return;
    swipeStart.current = null;
    const dy = event.clientY - start.y;
    if (Math.abs(dy) < 32 || Math.abs(dy) <= Math.abs(event.clientX - start.x)) return;
    suppressClick.current = true;
    chooseScope(dy > 0 ? 'whole' : 'short');
  }

  function stopPlayback() {
    activePlayback.current = null;
    cancelAnimationFrame(frame.current);
    audioRef.current?.pause();
    setPlayingClip(null);
  }

  function playClip(key: string, start: number, end: number) {
    const audio = audioRef.current;
    if (!audio) return;
    const alreadyPlaying = activePlayback.current?.key === key;
    stopPlayback();
    if (alreadyPlaying) return;
    const playback = {key, remaining: 2};
    activePlayback.current = playback;
    setTime(start);
    setFailed(false);
    audio.currentTime = start;

    function advance() {
      if (!audio || activePlayback.current !== playback) return;
      if (!audio.seeking && (audio.ended || audio.currentTime >= end)) {
        playback.remaining -= 1;
        if (playback.remaining === 0) {
          stopPlayback();
          return;
        }
        audio.currentTime = start;
        setTime(start);
        if (audio.paused) startAudio();
      } else if (!audio.seeking && !audio.paused) {
        setPlayingClip(key);
        setTime(Math.max(start, Math.min(audio.currentTime, end)));
      }
      frame.current = requestAnimationFrame(advance);
    }

    function startAudio() {
      void audio?.play().catch(() => {
        if (activePlayback.current !== playback) return;
        stopPlayback();
        setFailed(true);
      });
    }

    startAudio();
    frame.current = requestAnimationFrame(advance);
  }

  const clips = scope === 'whole'
    ? [{key: 'whole', start: 0, end: example.duration, label: t('about.replay.playWhole')}]
    : [
        {key: 'first', start: 0, end: example.firstEnd, label: t('about.replay.playFirst')},
        {key: 'last', start: example.lastStart, end: example.duration, label: t('about.replay.playShort')},
      ];

  return (
    <div className="about-replay" role="group" aria-label={t('about.replay.label')}>
      <p className="about-replay__hint" aria-live="polite">
        {t(scope === 'whole' ? 'about.opening.splitHint' : 'about.opening.mergeHint')}
      </p>
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="none"
      />
      <div
        className="about-replay__wave"
        style={waveformStyle}
        data-scope={scope}
        data-playing-clip={playingClip ?? undefined}
        onPointerDown={event => {
          suppressClick.current = false;
          startSwipe(event);
        }}
        onPointerUp={endSwipe}
        onPointerCancel={() => { swipeStart.current = null; }}
      >
          <span className="about-replay__first" />
          <span className="about-replay__selection" />
          <span className="about-replay__bars" aria-hidden="true">
            {example.peaks.map((height, index) => (
              <i
                key={index}
                data-clip-region={
                  (index + 0.5) / example.peaks.length < example.firstEnd / example.duration
                    ? 'first'
                    : (index + 0.5) / example.peaks.length >= lastClip ? 'last' : 'gap'
                }
                style={{height: `${height}%`}}
              />
            ))}
          </span>
          <span className="about-replay__gesture-icon" aria-hidden="true">
            {scope === 'whole' ? '\u2702\uFE0F' : '\u{1F517}'}
          </span>
          {playingClip && (
            <i
              className="about-replay__cursor"
              style={{left: `${Math.min(100, 100 * time / example.duration)}%`}}
            />
          )}
        {clips.map(clip => (
          <button
            key={clip.key}
            type="button"
            className="about-replay__clip"
            data-clip={clip.key}
            aria-label={clip.label}
            aria-pressed={playingClip === clip.key}
            onKeyDown={event => {
              if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
              event.preventDefault();
              chooseScope(event.key === 'ArrowDown' ? 'whole' : 'short');
            }}
            onClick={event => {
              if (!suppressClick.current || event.detail === 0) playClip(clip.key, clip.start, clip.end);
              suppressClick.current = false;
            }}
          />
        ))}
      </div>
      {failed && <p role="alert">{t('about.demo.error')}</p>}
    </div>
  );
}
