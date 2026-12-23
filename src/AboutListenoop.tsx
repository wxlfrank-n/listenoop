import {LANGUAGE_LABELS} from '../../listenoop-web/src/i18n/languageOptions';
import {PracticeStory} from '../../listenoop-web/src/components/PracticeStory';
import {dictionaryFor, translate} from '../../listenoop-web/src/i18n/translations';
import {useConfig} from './config';
import type {ReactNode} from 'react';
import {useEffect, useRef, useState} from 'react';
import type {KeyboardEvent, MouseEvent, TouchEvent, WheelEvent} from 'react';
import {useT} from './i18n';
import PlayIcon from './assets/icons/play.svg?react';
import {ListeningLoopIcon} from './components/ListeningLoopIcon';
import {DEFAULT_CONFIG} from './config';
import {AboutClipDemo, DemoAudioCredit} from './components/AboutClipDemo';
import {AboutReplayExample} from './components/AboutReplayExample';
import './components/AboutListenoop.css';

function canScrollVertically(panel: HTMLElement, direction: number) {
  return direction < 0
    ? panel.scrollTop > 1
    : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1;
}

const openingSlides = ['context', 'question', 'solution', 'example', 'introTitle'] as const;
const duolingoLanguages = ['en', 'es', 'fr', 'ja', 'de', 'ko', 'it', 'zh', 'pt', 'hi'] as const;
const standaloneSections = [...openingSlides, 'demoDetails', 'practice'] as const;
const bundledSections = [...openingSlides, 'demo', 'demoDetails', 'manual', 'practice'] as const;
const screenshots = [
  ['replay', "clip-replay.png"],
  ['speed', "playback-speed.png"],
  ['playlists', "playlists.png"],
] as const;
const demoHash = '#demo';
const demoHints = ['listen', 'mergeHint', 'splitHint', 'pace'] as const;
type DemoHint = typeof demoHints[number];
const questions = ['rewind', 'markers', 'shadow'] as const;
const steps = {
  manual: (['load', 'replay', 'edit', 'pace'] as const).map(
    (step) => `about.manual.${step}` as const,
  ),

};

function AudioImportInstructions() {
  const t = useT();
  const playlistRef = useRef<HTMLSpanElement>(null);
  const instructionsRef = useRef<HTMLButtonElement>(null);

  return (
    <p>
      {t('about.manual.load.tap')}{' '}
      <button
        type="button"
        className="about-import-button"
        aria-label={t('about.manual.load.more')}
        onClick={() => playlistRef.current?.focus()}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="5" r="1.7" fill="currentColor" />
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <circle cx="12" cy="19" r="1.7" fill="currentColor" />
        </svg>
      </button>{' '}
      <span ref={playlistRef} tabIndex={-1}>
        {t('about.manual.load.playlist')}
      </span>{' '}
      <button
        type="button"
        className="about-import-button"
        aria-label={t('about.manual.load.music')}
        onClick={() => instructionsRef.current?.focus()}
      >
        <span aria-hidden="true">&#9835;</span>
      </button>{' '}
      <span>
        {t('about.manual.load.instructions')}
      </span>{' '}
      <span className="about-import-option">
        <button type="button" ref={instructionsRef} aria-disabled="true">
          {t('about.manual.load.files')}
        </button>
      </span>{' '}
      {t('about.manual.load.and')}{' '}
      <span className="about-import-option">
        <button type="button" aria-disabled="true">
          {t('about.manual.load.folder')}
        </button>
      </span>{' '}
      {t('about.manual.load.playlistTip')}
    </p>
  );
}

export function AboutListenoop({
  appUrl,
  settings,
  stores,
  brand,
  bundled,
}: {
  appUrl?: string;
  settings: ReactNode;
  stores: {label: string; url?: string}[];
  brand: ReactNode;
  bundled: boolean;
}) {
  const sections = bundled ? bundledSections : standaloneSections;
  const lastSection = sections.length - 1;
  const demoIndex = bundled ? bundledSections.indexOf('demo') : standaloneSections.indexOf('example');
  const {config} = useConfig();
  const guideMessages = dictionaryFor(config.language);
  const guideT: Parameters<typeof PracticeStory>[0]['t'] = (key, params) =>
    translate(guideMessages, key, params);
  const t = useT();
  const [index, setIndex] = useState(() => !bundled && location.hash === demoHash ? demoIndex : 0);
  const [demoStep, setDemoStep] = useState<DemoHint>(bundled ? 'mergeHint' : 'listen');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(
    DEFAULT_CONFIG.playbackSpeed,
  );
  const focusAfterNavigation = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wheel = useRef({time: -Infinity, total: 0, moved: false});
  const touch = useRef<{id: number; x: number; y: number; up: boolean; down: boolean} | null>(null);
  const section = sections[index]!;
  const opening = index < openingSlides.length;
  const showDemo = section === 'demo' || (!bundled && section === 'example');

  useEffect(() => {
    if (!focusAfterNavigation.current) return;
    focusAfterNavigation.current = false;
    if (panelRef.current) panelRef.current.scrollTop = 0;
    headingRef.current?.focus({preventScroll: true});
  }, [index]);

  useEffect(() => {
    if (bundled) return;
    const onHashChange = () => {
      const destination = location.hash === demoHash ? demoIndex : 0;
      if (destination === index) return;
      focusAfterNavigation.current = true;
      setDemoStep('listen');
      setIndex(destination);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [bundled, demoIndex, index]);

  function goTo(next: number) {
    const destination = Math.max(0, Math.min(lastSection, next));
    if (destination === index) return;
    if (!bundled) {
      const url = new URL(location.href);
      if (destination === demoIndex) url.hash = demoHash;
      else if (url.hash === demoHash) url.hash = '';
      if (url.href !== location.href) history.replaceState(history.state, '', url);
    }
    focusAfterNavigation.current = true;
    setDemoStep(bundled ? 'mergeHint' : 'listen');
    setIndex(destination);
  }

  function openDemo(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(demoIndex);
  }

  function handleDemoEdit(action: 'merge' | 'split') {
    setDemoStep(step => {
      if ((step === 'listen' || step === 'mergeHint') && action === 'merge') return 'splitHint';
      if (step === 'splitHint' && action === 'split') return 'pace';
      return step;
    });
  }

  function usesOwnGestures(target: EventTarget) {
    return target instanceof Element && Boolean(target.closest('.stacked-waveform, .playback-speed, .clip-reps, .about-replay__wave, .capsule-select'));
  }

  function onWheel(event: WheelEvent<HTMLElement>) {
    if (event.ctrlKey || usesOwnGestures(event.target)) return;
    const now = performance.now();
    const gesture = wheel.current;
    if (now - gesture.time > 180) {
      gesture.total = 0;
      gesture.moved = false;
    }
    gesture.time = now;
    if (gesture.moved || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (canScrollVertically(event.currentTarget, event.deltaY)) {
      gesture.total = 0;
      return;
    }
    gesture.total += event.deltaY * (event.deltaMode === 0 ? 1 : 40);
    if (Math.abs(gesture.total) >= 36) {
      gesture.moved = true;
      goTo(index + Math.sign(gesture.total));
    }
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    const point = event.touches[0];
    touch.current =
      event.touches.length === 1 && point && !usesOwnGestures(event.target)
        ? {
            id: point.identifier,
            x: point.clientX,
            y: point.clientY,
            up: !canScrollVertically(event.currentTarget, 1),
            down: !canScrollVertically(event.currentTarget, -1),
          }
        : null;
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const point = event.changedTouches[0];
    if (!point || point.identifier !== start.id) return;
    const dx = start.x - point.clientX;
    const dy = start.y - point.clientY;
    if (Math.abs(dy) >= 48 && Math.abs(dy) > Math.abs(dx) * 1.2 && (dy > 0 ? start.up : start.down)) {
      goTo(index + Math.sign(dy));
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (
      usesOwnGestures(event.target) ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      goTo(event.key === 'Home' ? 0 : lastSection);
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      if (!event.repeat) goTo(index + (event.key === 'ArrowRight' ? 1 : -1));
      return;
    }
    const direction = (
      {ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1} as Record<
        string,
        number
      >
    )[event.key];
    if (!direction) return;
    event.preventDefault();
    const panel = panelRef.current!;
    if (canScrollVertically(panel, direction)) {
      panel.scrollTop += direction * (event.key.startsWith('Page') ? panel.clientHeight * 0.85 : 48);
    } else if (!event.repeat) {
      goTo(index + direction);
    }
  }

  return (
    <main
      className={bundled ? 'about-page' : 'about-page promotion-page'}
      aria-label={t('actions.about')}
      onKeyDown={onKeyDown}
    >
      <header className="about-header">
        <div className="site-brand">
          {brand}
          <span>Listenoop</span>
        </div>
        {settings}
        {!bundled && (
          <a className="about-capsule promotion-demo-link" href={demoHash} onClick={openDemo} aria-current={showDemo ? 'location' : undefined}>
            {t('promotion.demo')}
          </a>
        )}
        {bundled && appUrl && (
          <a className="about-capsule" href={appUrl}>
            {t('about.open')}
          </a>
        )}
      </header>
      <section
        key={index}
        ref={panelRef}
        className="about-section"
        aria-labelledby="about-heading"
        tabIndex={0}
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          touch.current = null;
        }}
      >
        <div
          data-slide={section}
          data-opening-slide={opening ? section : undefined}
          className={`about-content${opening ? ' about-content--opening' : ''}`}
        >
          <div className="about-intro">
            <h1 ref={headingRef} id="about-heading" tabIndex={-1}>
              {section === 'practice' ? (
                <span className="about-practice-heading">
                  {guideT('manual.storySignoff')}{' '}<span aria-hidden="true"><ListeningLoopIcon size="1.1em" /></span>
                </span>
              ) : section === 'demo' || section === 'manual' ? (
                t(`about.${section}.title`)
              ) : section === 'demoDetails' ? (
                t('about.demo.detailsTitle')
              ) : section === 'introTitle' && !bundled ? (
                t('about.demo.solutions.shadow.title')
              ) : section === "introTitle" ? (
                <strong className="about-opening-brand-line">
                  <span aria-hidden="true"><ListeningLoopIcon size="1.1em" /></span>
                  {' '}Listenoop{' '}{t('about.opening.introTitle')}
                </strong>
              ) : (
                <em>{t(`about.opening.${section}`)}</em>
              )}
            </h1>
            {section === 'context' && !bundled && (
              <>
                <p>{t('promotion.lead')}</p>
                <a className="about-capsule about-opening-next" href={demoHash} onClick={openDemo}>
                  {t('promotion.tryDemo')}
                </a>
              </>
            )}
            {section === 'introTitle' && <p>{t('about.opening.closing')}</p>}
          </div>
          {section === 'context' && !bundled && (
            <ol className="promotion-languages">
              {duolingoLanguages.map((language, position) => (
                <li key={language} lang={language} style={{animationDelay: `${160 + position * 65}ms`}}>
                  {LANGUAGE_LABELS[language]}
                </li>
              ))}
            </ol>
          )}
          {(section === 'question' || (bundled && section === 'introTitle')) && (
            <ul className="about-opening-problems" data-solved={section === 'introTitle'}>
              {questions.map(question => (
                <li key={question}>
                  <span className="about-opening-problem">
                    {t(`about.opening.problems.${question}`)}
                  </span>
                  {section === 'introTitle' && (
                    <span className="about-opening-answer">
                      <span aria-hidden="true">&#10003;</span>
                      {t(`about.opening.answers.${question}`)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
          {section === 'solution' && (
            <div className="about-opening-solution">
              <p>{t('about.opening.lead')}</p>
            </div>
          )}
          {section === 'example' && bundled && (
            <div className="about-opening-preview"><AboutReplayExample /></div>
          )}
          {section === 'introTitle' && (
            <div className="about-opening-story">
              <button type="button" className="about-capsule about-opening-next" onClick={() => goTo(demoIndex)}>
                {t('about.opening.tryIt')}
                <span aria-hidden="true">&#8594;</span>
              </button>
              <button type="button" className="about-capsule about-opening-restart" onClick={() => goTo(0)}>
                {t('about.opening.restart')}
              </button>
            </div>
          )}
          {showDemo && (
            <div className={bundled ? 'about-demo-panel' : 'about-demo-panel about-opening-preview promotion-player'}>
              {bundled ? (
                <p aria-live="polite">{t(demoStep === 'pace' ? 'about.demo.gestures' : `about.demo.${demoStep === 'listen' ? 'mergeHint' : demoStep}`)}</p>
              ) : (
                <div className="promotion-demo-hints" aria-live="polite">
                  {demoHints.map(hint => (
                    <p key={hint} data-visible={hint === demoStep} aria-hidden={hint !== demoStep}>
                      {t(hint === 'listen' || hint === 'pace' ? `promotion.${hint}` : `about.demo.${hint}`)}
                    </p>
                  ))}
                </div>
              )}
              <AboutClipDemo
                frontPage={!bundled}
                onEdit={handleDemoEdit}
                onListen={() => setDemoStep(step => step === 'listen' ? 'mergeHint' : step)}
                playbackSpeed={playbackSpeed}
                onPlaybackSpeedChange={setPlaybackSpeed}
              />
              {!bundled && (
                <aside className="promotion-availability" aria-labelledby="promotion-availability-heading">
                  <h2 id="promotion-availability-heading">{t('promotion.get')}</h2>
                  {stores.some(store => !store.url) && (
                    <p id="promotion-store-status" className="promotion-store-status">{t('promotion.availability')}</p>
                  )}
                  <div className="promotion-footer-links">
                    {stores.map(store => store.url ? (
                      <a key={store.label} className="about-capsule about-opening-next" href={store.url}>
                        {store.label}
                      </a>
                    ) : (
                      <button
                        key={store.label}
                        type="button"
                        className="about-capsule"
                        disabled
                        aria-describedby="promotion-store-status"
                      >
                        {store.label}
                      </button>
                    ))}
                  </div>
                </aside>
              )}
              {!bundled && <DemoAudioCredit />}
            </div>
          )}
          {section === 'demoDetails' && (
            <>
              {bundled && <dl className="about-solutions">
                {questions.map((question) => (
                  <div key={question}>
                    <dt>{t(`about.opening.${question}`)}</dt>
                    <dd>
                      <strong>{t(`about.demo.solutions.${question}.title`)}</strong>
                      <p>{t(`about.demo.solutions.${question}.detail`)}</p>
                    </dd>
                  </div>
                ))}
              </dl>}
              {!bundled && (
                <div className="about-screenshots">
                  {screenshots.map(([feature, filename]) => (
                    <figure key={feature}>
                      <figcaption>
                        <h2>{t(`about.screenshots.${feature}.title`)}</h2>
                        <p>{t(`about.screenshots.${feature}.detail`)}</p>
                      </figcaption>
                      <div className="promotion-screenshot-frame">
                        <img
                          src={`${import.meta.env.BASE_URL}screenshots/${config.theme}/${filename}`}
                          className={`promotion-screenshot--${feature}`}
                          width={860}
                          height={1420}
                          decoding="async"
                          alt={t(`about.screenshots.${feature}.alt`)}
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              )}
            </>
          )}
          {section === 'practice' && (
            <div className="promotion-practice-story">
              <PracticeStory t={guideT} />
              <button type="button" className="about-capsule site-section-link" onClick={() => goTo(demoIndex)}>
                {t('about.demo.back')}
              </button>
              {!bundled && (
                <footer className="promotion-availability">
                  <div className="promotion-footer-links">
                    <a href={`${import.meta.env.BASE_URL}privacy.html#${config.language}`}>{t('promotion.privacy')}</a>
                    <a href="mailto:listenoop@gmail.com">{t('promotion.support')}</a>
                  </div>
                </footer>
              )}
            </div>
          )}
          {section === 'manual' && (
            <>
              <ol className="about-steps">
                {steps[section].map((step) => (
                  <li key={step}>
                    <h2>{t(`${step}.title`)}</h2>
                    {step === 'about.manual.replay' ? (
                      <p>
                        {t('about.manual.replay.press')}{' '}
                        <button
                          type="button"
                          className="control-btn control-btn--play about-inline-play"
                          aria-label={t('about.demo.player')}
                          onClick={() => goTo(demoIndex)}
                        >
                          <PlayIcon width={22} height={22} aria-hidden="true" />
                        </button>{' '}
                        {t('about.manual.replay.detail')}
                      </p>
                    ) : (
                      <p>{t(`${step}.detail`)}</p>
                    )}
                    {step === 'about.manual.load' && <AudioImportInstructions />}
                  </li>
                ))}
              </ol>
              <button
                type="button"
                className="about-capsule site-section-link"
                onClick={() => goTo(demoIndex)}
              >
                {t('about.demo.back')}
              </button>
            </>
          )}
        </div>
      </section>
      {!bundled && (
        <nav className="promotion-navigation" aria-label={t('promotion.sections')}>
          <button type="button" className="about-capsule" disabled={index === 0} onClick={() => goTo(index - 1)}>
            {guideT('manual.previous')}
          </button>
          <span aria-live="polite">{index + 1} / {sections.length}</span>
          <button type="button" className="about-capsule" disabled={index === lastSection} onClick={() => goTo(index + 1)}>
            {guideT('manual.next')} <span aria-hidden="true">↓</span>
          </button>
        </nav>
      )}
    </main>
  );
}
