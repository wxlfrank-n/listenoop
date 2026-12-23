/** Small screens retain the time window calculated for a 600px viewport. */
const SMALL_VIEWPORT_THRESHOLD_PX = 600;

/** A minimum-length clip occupies 45px above the small-screen threshold. */
const MIN_CLIP_WIDTH_PX = 45;

export function getWindowSecs(width: number, minClipLength: number): number {
  return (
    (Math.max(width, SMALL_VIEWPORT_THRESHOLD_PX) * minClipLength) /
    MIN_CLIP_WIDTH_PX
  );
}
