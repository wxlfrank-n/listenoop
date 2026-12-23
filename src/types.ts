import type {Clip} from './utils/clips';

/**
 * Prepared waveform data ready for visualization.
 *
 * @property data - Signed PCM samples, or bin minima when maxima are provided
 * @property sampleRate - Samples or bins per second
 */
export interface WaveformData {
  data: Float32Array;
  maxima?: Float32Array;
  sampleRate: number;
  duration: number;
}

/**
 * Direction of a swipe gesture on a clip.
 *
 * - "up"/"down": vertical, splits / merges with the nearest neighbor.
 * - "down-right": diagonal 15-75 deg below horizontal, merges with the clip to
 *   the right.
 * - "down-left": diagonal 15-75 deg below horizontal, merges with the clip to
 *   the left.
 * - "up-right": diagonal 15-75 deg above horizontal, splits the rightmost part
 *   of the merged clip.
 * - "up-left": diagonal 15-75 deg above horizontal, splits the leftmost part of
 *   the merged clip.
 */
export type SwipeDirection =
  'up' | 'down' | 'up-right' | 'down-right' | 'up-left' | 'down-left';

/**
 * Viewport rectangle over the full waveform, shared by the waveform-drawing
 * components (Waveform, Clip, StackRow). References the start/window of
 * the visible slice in seconds plus the SVG viewBox geometry.
 *
 * @property windowStartSec - Start time (seconds) of the visible window
 * @property windowLen - Visible window length (seconds)
 * @property innerH - Inner drawing height (viewBox height minus padding)
 * @property vbW - SVG viewBox width
 * @property vbH - SVG viewBox height
 */
export interface WaveWindow {
  windowStartSec: number;
  windowLen: number;
  innerH: number;
  vbW: number;
  vbH: number;
}

/**
 * A one-shot request to start playing a clip, described as data.
 *
 * The demo issues this after regrouping its prepared clips.
 *
 * `nonce` makes each request distinguishable: a repeated request for the very
 * same clip must still re-arm playback, and the view guards against handling
 * the same one twice.
 */
export interface ClipPlayRequest {
  clip: Clip;
  repetitions: number;
  nonce: number;
}
