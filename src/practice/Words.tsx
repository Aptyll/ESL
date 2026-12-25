import { useState } from 'react';
import { Icon } from '../shell/Icon';
import { Help } from '../shell/ui';

/** Helpful words. Students tap the ones they used. */
export function Words({ words }: { words: string[] }) {
  const [used, setUsed] = useState<string[]>([]);
  const toggle = (word: string) => setUsed(used.includes(word) ? used.filter((w) => w !== word) : [...used, word]);
  return (
    <div>
      <p className="pa-label">Words to use. Tap the ones you used.</p>
      <Help es="Palabras para usar. Toca las que usaste." />
      <div className="pa-words">
        {words.map((word) => (
          <button key={word} type="button" aria-pressed={used.includes(word)} onClick={() => toggle(word)}>
            {used.includes(word) && <Icon name="check" size={18} width={3} />}
            {word}
          </button>
        ))}
      </div>
    </div>
  );
}
