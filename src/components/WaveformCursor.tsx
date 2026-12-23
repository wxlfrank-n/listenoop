import {memo, useEffect, useRef, useState} from 'react';
import {formatTime} from '../utils/format';
import {startFrameLoop} from '../utils/raf';
import './WaveformCursor.css';

interface WaveformCursorProps {
  getPlayedPct: () => number;
  getCurrentTime: () => number;
}

export const WaveformCursor = memo(
  ({getPlayedPct, getCurrentTime}: WaveformCursorProps) => {
    const elRef = useRef<HTMLDivElement>(null);
    const [initialPct] = useState(() => getPlayedPct() * 100);
    const prevPctRef = useRef(initialPct);
    const prevTimeLabelRef = useRef(formatTime(getCurrentTime()));

    useEffect(
      () =>
        startFrameLoop(() => {
          const el = elRef.current;
          if (!el) return;

          const pct = getPlayedPct() * 100;

          if (Math.abs(pct - prevPctRef.current) > 1e-6) {
            prevPctRef.current = pct;

            const parentWidth = el.parentElement?.clientWidth ?? 0;
            const maxPct =
              parentWidth > 2 ? ((parentWidth - 2) / parentWidth) * 100 : 100;

            el.style.left = `${Math.max(0, Math.min(pct, maxPct))}%`;
          }

          const label = el.firstElementChild as HTMLElement | null;
          if (label) {
            if (pct <= 3) {
              label.style.left = '6px';
              label.style.right = 'auto';
              label.style.transform = 'translateX(0)';
            } else if (pct >= 97) {
              label.style.right = '6px';
              label.style.left = 'auto';
              label.style.transform = 'translateX(0)';
            } else {
              label.style.left = 'auto';
              label.style.right = 'auto';
              label.style.transform = 'translateX(-50%)';
            }
          }

          const timeLabel = formatTime(getCurrentTime());
          if (timeLabel !== prevTimeLabelRef.current) {
            prevTimeLabelRef.current = timeLabel;
            const label = el.firstElementChild;
            if (label) label.textContent = timeLabel;
          }
        }),
      [getCurrentTime, getPlayedPct],
    );

    return (
      <div
        ref={elRef}
        className="stacked-waveform__cursor"
        style={{left: `${initialPct}%`}}
      >
        <div className="stacked-waveform__time">
          {formatTime(getCurrentTime())}
        </div>
      </div>
    );
  },
);
