import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { NORMAL, onSoundChange, SLOW, soundBroken, speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { Help } from '../shell/ui';
import { PlayWave } from './Wave';

interface Props {
  /** What is read aloud, in order. The student can ask to see it. */
  lines: string[];
  /** Read aloud in place of the lines, where the voice needs another spelling. */
  say?: string;
  /** No "Show words", because the words would give the answer away. */
  hideWords?: boolean;
  /** Read before the clip the first time, for students who cannot read the instructions. */
  intro?: string;
  /** Shows the words for good, such as after the question is answered. */
  reveal?: boolean;
  /** Waits for a tap, for a clip the student has just heard. */
  wait?: boolean;
}

/** The dark card for listening: play, slow, and the words for a student who needs them. */
export function SoundCard({ lines, say, hideWords = false, intro, reveal = false, wait = false }: Props) {
  const text = say ?? lines.join(' ');
  const [at, setAt] = useState(0);
  const [asked, setAsked] = useState(false);
  const broken = useSyncExternalStore(onSoundChange, soundBroken);
  const turn = useRef(0);
  const timer = useRef<number>(undefined);
  const shown = reveal || asked || broken;

  async function play(rate: number) {
    const mine = ++turn.current;
    clearInterval(timer.current);
    setAt(0);
    // Browsers do not say how long speech will take, so the bars follow an estimate.
    const length = (text.length * 62) / rate;
    const started = Date.now();
    timer.current = window.setInterval(() => setAt(Math.min(0.96, (Date.now() - started) / length)), 100);
    await speak(text, rate);
    if (mine !== turn.current) return;
    clearInterval(timer.current);
    setAt(1);
  }

  useEffect(() => {
    if (wait) return;
    let live = true;
    const before = turn.current;
    void (async () => {
      if (intro) await speak(intro);
      if (live && turn.current === before) void play(NORMAL);
    })();
    return () => {
      live = false;
      turn.current++;
      clearInterval(timer.current);
    };
    // Only when the card opens.
  }, []);

  return (
    <div className="sound-card">
      <div className="sound-card-row">
        <button type="button" className="sound-card-play" aria-label="Listen" onClick={() => void play(NORMAL)}>
          <Icon name="sound" size={38} />
        </button>
        <PlayWave at={at} />
      </div>
      {shown && (
        <div className="sound-card-words">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
      <div className="sound-card-row">
        <button type="button" className="sound-card-extra" onClick={() => void play(SLOW)}>
          Slow
          <Help es="Lento" />
        </button>
        {!reveal && !broken && !hideWords && (
          <button type="button" className="sound-card-extra" aria-pressed={asked} onClick={() => setAsked(!asked)}>
            {asked ? 'Hide words' : 'Show words'}
            <Help es={asked ? 'Ocultar palabras' : 'Ver palabras'} />
          </button>
        )}
      </div>
      {broken && <p>Sound is not working on this device. Ask your teacher for help.</p>}
    </div>
  );
}
