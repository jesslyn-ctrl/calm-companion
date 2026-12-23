// Makes the two sounds in assets/. Nothing here is a recording. Run: node scripts/make-sounds.mjs
import { writeFileSync } from 'node:fs';

const rate = 22050;

function wav(samples) {
  const data = Buffer.alloc(44 + samples.length * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + samples.length * 2, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(rate, 24); data.writeUInt32LE(rate * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((s, i) => data.writeInt16LE(Math.round(s * 32767), 44 + i * 2));
  return data;
}

// Soft, deep noise, like steady rain far away. The same seed gives the same file.
let seed = 20261224;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2 ** 31 - 1;
};
const noise = Float64Array.from({ length: rate * 24 }, random);

// The filter runs around the loop twice and keeps the second round, so the end flows into the start.
function smooth(input, cutoff) {
  const step = 1 - Math.exp((-2 * Math.PI * cutoff) / rate);
  const output = new Float64Array(input.length);
  let value = 0;
  for (let round = 0; round < 2; round += 1) input.forEach((s, i) => { value += step * (s - value); output[i] = value; });
  return output;
}
const deep = smooth(noise, 45);
let calm = smooth(smooth(noise, 420), 900).map((s, i) => s - deep[i] * 0.8);
const peak = calm.reduce((most, s) => Math.max(most, Math.abs(s)), 0);
calm = calm.map((s) => (s / peak) * 0.8);
writeFileSync(new URL('../assets/calm.wav', import.meta.url), wav(calm));

// One soft note, for turning the page.
const note = Float64Array.from({ length: rate }, (_, i) => {
  const t = i / rate;
  return 0.25 * Math.min(1, t / 0.06) * Math.exp(-4.5 * t) * Math.min(1, (1 - t) / 0.05) * Math.sin(2 * Math.PI * 523.25 * t);
});
writeFileSync(new URL('../assets/page.wav', import.meta.url), wav(note));
