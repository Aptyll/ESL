import type { ReactNode } from 'react';
import { useProfile } from '../lib/profiles';
import { speak } from '../lib/speech';
import { Icon } from './Icon';

/** A round button that reads some English aloud. Put one beside any text a beginner must understand. */
export function Hear({ text, rate, label }: { text: string; rate?: number; label?: string }) {
  return (
    <button type="button" className="hear" aria-label={label ?? `Hear: ${text}`} onClick={() => void speak(text, rate)}>
      <Icon name="sound" size={25} />
    </button>
  );
}

/** A help line in the student's home language. Shows nothing when they chose English only. */
export function Help({ es }: { es?: string }) {
  const lang = useProfile()?.lang;
  return lang === 'es' && es ? (
    <span className="help" lang="es">
      {es}
    </span>
  ) : null;
}

export function EmptyPage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="page">
      <h1>{title}</h1>
      {children}
    </div>
  );
}
