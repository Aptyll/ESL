import { useEffect, useRef } from 'react';
import './sound.css';

/** Bar heights as a share of the full height, for a wave that is not moving. */
const rest = Array.from({ length: 36 }, (_, i) => [0.3, 0.62, 0.4][i % 3]! + (i % 7 === 0 ? 0.05 : 0));

/** Sound bars that fill from left to right as the clip plays. `at` goes from 0 to 1. */
export function PlayWave({ at }: { at: number }) {
  const bars = rest.slice(0, 24);
  return (
    <div className="wave" aria-hidden="true">
      {bars.map((height, i) => (
        <i key={i} className={i < at * bars.length ? 'is-on' : undefined} style={{ height: `${height * 100}%` }} />
      ))}
    </div>
  );
}

/** Bars that move with the student's voice. The sound is only measured here, never kept or sent. */
export function VoiceWave({ stream }: { stream: MediaStream | null }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stream || !box.current || typeof AudioContext === 'undefined') return;
    const bars = [...box.current.children] as HTMLElement[];
    const audio = new AudioContext();
    const meter = audio.createAnalyser();
    meter.fftSize = 512;
    audio.createMediaStreamSource(stream).connect(meter);
    const samples = new Uint8Array(meter.fftSize);
    const levels = bars.map(() => 0);
    // A new level enters on the right and the older ones move left.
    const timer = setInterval(() => {
      meter.getByteTimeDomainData(samples);
      const loudest = samples.reduce((most, s) => Math.max(most, Math.abs(s - 128)), 0) / 128;
      levels.shift();
      levels.push(Math.min(1, loudest * 2.5));
      bars.forEach((bar, i) => (bar.style.height = `${12 + 88 * levels[i]!}%`));
    }, 60);
    return () => {
      clearInterval(timer);
      void audio.close();
    };
  }, [stream]);
  return (
    <div className="wave wave-voice" aria-hidden="true" ref={box}>
      {rest.map((_, i) => (
        <i key={i} style={{ height: '12%' }} />
      ))}
    </div>
  );
}
