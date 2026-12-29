import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';

const RATE = 44100;
const DEFAULT_SECONDS = 60;
const narration = 'public/narration.mp3';
const hasNarration = existsSync(narration);
let seconds = DEFAULT_SECONDS;

if (hasNarration) {
  const output = execFileSync(
    'npx',
    ['remotion', 'ffprobe', '-v', 'error', '-show_entries',
      'format=duration', '-of',
      'default=noprint_wrappers=1:nokey=1', narration],
    {encoding: 'utf8'},
  );

  const length = Number(output.trim().split('\n').pop());

  if (!Number.isFinite(length) || length <= 0) {
    throw new Error(`Could not read ${narration}`);
  }

  seconds = length + 0.8;

  if (seconds > 65) {
    console.warn(`Video length: ${seconds.toFixed(1)} seconds`);
  }
}

const writeWav = (path, samples) => {
  const buffer = Buffer.alloc(44 + samples.length * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + samples.length * 2, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(RATE, 24);
  buffer.writeUInt32LE(RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(samples.length * 2, 40);

  samples.forEach((s, i) => {
    buffer.writeInt16LE(
      Math.round(Math.max(-1, Math.min(1, s)) * 32767),
      44 + i * 2
    );
  });

  writeFileSync(path, buffer);
};

const sine = (f, t) => Math.sin(2 * Math.PI * f * t);

const chords = [
  [110, 164.81, 261.63],
  [87.31, 130.81, 220],
  [130.81, 196, 329.63],
  [98, 146.83, 246.94],
];

const CHORD = 4;
const music = new Float64Array(Math.ceil(seconds * RATE));

for (let i = 0; i < music.length; i++) {
  const t = i / RATE;
  const local = t % CHORD;
  const notes = chords[Math.floor(t / CHORD) % chords.length];
  const swell = Math.min(1, local / 0.8, (CHORD - local) / 0.8);
  const pad = notes.reduce(
    (sum, f) => sum + sine(f, t) + 0.4 * sine(f * 1.003, t),
    0
  );
  const beat = t % 0.5;
  const pulse = sine(55, beat) * Math.exp(-beat * 14);
  const fade = Math.min(1, t / 1.5, (seconds - t) / 2);
  music[i] = (pad * swell * 0.09 + pulse * 0.25) * fade;
}

const whoosh = new Float64Array(Math.floor(0.6 * RATE));
let seed = 1;
let low = 0;

for (let i = 0; i < whoosh.length; i++) {
  const p = i / whoosh.length;
  seed = (seed * 16807) % 2147483647;
  const noise = (seed / 2147483647) * 2 - 1;
  low += (noise - low) * (0.02 + 0.25 * p);
  whoosh[i] = low * Math.sin(Math.PI * p) ** 2;
}

mkdirSync('public/generated', {recursive: true});
writeWav('public/generated/music.wav', music);
writeWav('public/generated/whoosh.wav', whoosh);

writeFileSync(
  'src/generated.json',
  JSON.stringify({durationInSeconds: seconds, hasNarration}, null, 2)
);

console.log(`Ready: ${seconds.toFixed(1)}s`);
