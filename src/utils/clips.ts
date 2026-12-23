export interface Clip {
  start: number;
  end: number;
  vStart: number;
  vEnd: number;
  /** Original clips kept under a virtually merged parent. */
  children?: Clip[];
  /** Unpadded bounds of the original long clip before valley splitting. */
  longClipSource?: {start: number; end: number};
}

function asGroup(clips: Clip[]): Clip {
  const last = clips[clips.length - 1]!;
  return clips.length === 1
    ? clips[0]!
    : {
        start: clips[0]!.start,
        end: last.end,
        vStart: clips[0]!.vStart,
        vEnd: last.vEnd,
        children: clips,
      };
}
/** A split is valid only when both resulting interval spans meet the minimum. */
const isSplittableBoundary = (
  children: Clip[],
  i: number,
  minPieceSec: number,
): boolean => {
  const left = children[i - 1]!;
  const right = children[i]!;
  const first = children[0]!;
  const last = children[children.length - 1]!;
  return (
    left.end - first.start + 1e-9 >= minPieceSec &&
    last.end - right.start + 1e-9 >= minPieceSec
  );
};
/** List the midpoints and child indices of gaps that can split this clip. */
export function getClipSplitBoundaries(clip: Clip, minPieceSec = 0) {
  const boundaries: {time: number; index: number}[] = [];
  const children = clip.children ?? [];
  for (let i = 1; i < children.length; i++) {
    if (isSplittableBoundary(children, i, minPieceSec)) {
      boundaries.push({
        time: (children[i - 1]!.end + children[i]!.start) / 2,
        index: i,
      });
    }
  }
  return boundaries;
}

/** Pick the valid gap whose midpoint is nearest to the requested time. */
export function splitClipAtPosition(
  clip: Clip,
  target: number,
  minPieceSec = 0,
): [Clip, Clip] | null {
  const children = clip.children ?? [];
  let splitAt = -1;
  let nearestDistance = Infinity;
  for (const {time, index} of getClipSplitBoundaries(clip, minPieceSec)) {
    const distance = Math.abs(time - target);
    // Stable across platforms: ties within floating-point tolerance go left.
    if (distance < nearestDistance - 1e-9) {
      nearestDistance = distance;
      splitAt = index;
    }
  }
  if (splitAt === -1) return null;
  return [
    asGroup(children.slice(0, splitAt)),
    asGroup(children.slice(splitAt)),
  ];
}

function leafClips(clip: Clip): Clip[] {
  return clip.children?.length ? clip.children.flatMap(leafClips) : [clip];
}

/** Join existing clips while retaining all editable boundaries. */
export function mergeClipPair(left: Clip, right: Clip): Clip {
  return asGroup([...leafClips(left), ...leafClips(right)]);
}
