// Generates a gentle, warm 45-second romantic music-box / Rhodes chord progression WAV
import fs from "node:fs";
import path from "node:path";

const sampleRate = 44100;
const durationSec = 45;
const totalSamples = sampleRate * durationSec;
const buffer = Buffer.alloc(44 + totalSamples * 4); // 16-bit stereo

// WAV header
buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + totalSamples * 4, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16); // PCM
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(2, 22); // stereo
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 4, 28);
buffer.writeUInt16LE(4, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(totalSamples * 4, 40);

// Warm Fmaj7 -> Dm7 -> Bbmaj7 -> C6 progression (dreamy birthday vibe)
const chords = [
  [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
  [146.83, 220.0, 261.63, 349.23, 392.0], // Dm9
  [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
  [130.81, 196.0, 220.0, 261.63, 329.63], // C6
];

// Gentle arpeggio melody notes on top
const melody = [
  523.25, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, 783.99,
  698.46, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0, 523.25,
];

const chordDuration = 3.0; // seconds per chord
const noteDuration = 0.75; // seconds per melody chime

for (let i = 0; i < totalSamples; i++) {
  const t = i / sampleRate;
  const chordIdx = Math.floor(t / chordDuration) % chords.length;
  const chordTime = t % chordDuration;
  const chordEnv =
    Math.min(1, chordTime / 0.35) * Math.exp(-chordTime * 0.45);

  let pad = 0;
  const freqs = chords[chordIdx];
  for (let c = 0; c < freqs.length; c++) {
    const f = freqs[c];
    pad +=
      Math.sin(2 * Math.PI * f * t) * 0.55 +
      Math.sin(2 * Math.PI * f * 2 * t) * 0.12;
  }
  pad = (pad / freqs.length) * chordEnv * 0.32;

  // Soft music-box bell chime
  const noteIdx = Math.floor(t / noteDuration) % melody.length;
  const noteTime = t % noteDuration;
  const mf = melody[noteIdx];
  const bellEnv =
    Math.min(1, noteTime / 0.015) * Math.exp(-noteTime * 3.8);
  const bell =
    (Math.sin(2 * Math.PI * mf * t) * 0.7 +
      Math.sin(2 * Math.PI * mf * 2 * t) * 0.2) *
    bellEnv *
    0.16;

  // Global fade in (1.5s) and fade out (2.5s)
  let master = 1;
  if (t < 1.5) master = t / 1.5;
  if (t > durationSec - 2.5) master = Math.max(0, (durationSec - t) / 2.5);

  const left = Math.max(-0.95, Math.min(0.95, (pad + bell * 0.9) * master));
  const right = Math.max(-0.95, Math.min(0.95, (pad + bell * 1.1) * master));

  const offset = 44 + i * 4;
  buffer.writeInt16LE(Math.round(left * 32767), offset);
  buffer.writeInt16LE(Math.round(right * 32767), offset + 2);
}

const outPath = path.join(process.cwd(), "birthday-video", "public", "music.wav");
fs.writeFileSync(outPath, buffer);
console.log("Generated:", outPath);
