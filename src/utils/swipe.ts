import type {SwipeDirection} from '../types';
import {mergeClipPair, splitClipAtPosition, type Clip} from './clips';

export function editClipGrouping(
  clips: Clip[],
  index: number,
  direction: SwipeDirection,
  minClipLength: number,
  target?: number,
) {
  const clip = clips[index];
  if (!clip) return null;

  if (direction.startsWith('up')) {
    const pieces = splitClipAtPosition(
      clip,
      target ?? (clip.start + clip.end) / 2,
      minClipLength,
    );
    return pieces
      ? {
          clips: [
            ...clips.slice(0, index),
            ...pieces,
            ...clips.slice(index + 1),
          ],
          activeClip: index,
        }
      : null;
  }

  const previous = clips[index - 1];
  const next = clips[index + 1];
  const previousGap = previous ? clip.start - previous.end : Infinity;
  const nextGap = next ? next.start - clip.end : Infinity;
  const mergeLeft =
    direction === 'down-left' ||
    (direction === 'down' && previousGap <= nextGap);
  const neighbor = mergeLeft ? previous : next;
  if (!neighbor) return null;
  const start = mergeLeft ? index - 1 : index;
  const merged = mergeLeft
    ? mergeClipPair(neighbor, clip)
    : mergeClipPair(clip, neighbor);

  return {
    clips: [...clips.slice(0, start), merged, ...clips.slice(start + 2)],
    activeClip: start,
  };
}
