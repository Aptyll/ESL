import { useState } from 'react';
import { Icon } from '../shell/Icon';
import { Help } from '../shell/ui';

/** Helpful words. Students tap the ones they used. */
export function Words({ words, onTap }: { words: string[]; onTap?: (word: string) => void }) {
  const [used, setUsed] = useState<string[]>([]);
  const toggle = (word: string) => setUsed(used.includes(word) ? used.filter((w) => w !== word) : [...used, word]);
  return (
    <div className="pa-wordlist">
      <p>
        <strong>Words to use</strong> <span className="note">Tap a word when you use it.</span>
      </p>
      <Help es="Toca una palabra cuando la uses." />
      <div className="pa-words">
        {words.map((word) => (
          <button
            key={word}
            type="button"
            aria-pressed={used.includes(word)}
            onClick={() => {
              toggle(word);
              onTap?.(word);
            }}
          >
            {used.includes(word) && <Icon name="check" size={18} width={3} />}
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
