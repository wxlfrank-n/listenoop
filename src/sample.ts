import prepared from '../../listenoop-web/src/components/aboutDemoData.json';
import type {WaveformData} from './types';
import type {Clip} from './utils/clips';

const recording = 'american-english-example.mp3';

export const sampleUrl = new URL(
  `${import.meta.env.BASE_URL}music/${encodeURIComponent(recording)}`,
  document.baseURI,
).href;

function decodeSample(sample: typeof prepared) {
  // Each little-endian pair holds the signed extrema of one 2.5 ms PCM block.
  const bytes = Uint8Array.from(atob(sample.extrema), value => value.charCodeAt(0));
  const extrema = new DataView(bytes.buffer);
  const min = new Float32Array(bytes.length / 4);
  const max = new Float32Array(bytes.length / 4);
  const amplitudeScale = 16384;
  for (let i = 0; i < min.length; i++) {
    min[i] = extrema.getInt16(i * 4, true) / amplitudeScale;
    max[i] = extrema.getInt16(i * 4 + 2, true) / amplitudeScale;
  }

  const waveform: WaveformData = {
    data: min,
    maxima: max,
    sampleRate: sample.waveformRate,
    duration: sample.duration,
  };
  const clips: Clip[] = sample.clips;
  return {sourceStart: sample.sourceStart, waveform, clips};
}

export const aboutSample = decodeSample(prepared);
