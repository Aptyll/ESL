import { useState } from 'react';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { Finished, PracticeFrame } from './PracticeFrame';
import { loadDraft, saveDraft, saveResult } from './progress';
import { useGoals } from './useGoals';
import type { SetWith } from './types';
import { Words } from './Words';

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const countSentences = (text: string) => Math.max(1, text.split(/[.!?]+\s*/).filter(Boolean).length);
/** Enough to be a real try, low enough for a student who is just starting to write. */
const FEWEST_WORDS = 5;

export function WritingPractice({ set }: { set: SetWith<'writing'> }) {
  const task = set.writing;
  const goals = useGoals('writing');
  const [text, setText] = useState(() => loadDraft(task.id));
  const [step, setStep] = useState(0);
  const [checks, setChecks] = useState<string[]>([]);
  const words = countWords(text);
  // Grades 1 to 3 write by hand on the test, and the youngest students cannot type yet.
  const onPaper = ['K', '1', '2-3'].includes(set.grades);

  function change(value: string) {
    setText(value);
    saveDraft(task.id, value);
  }
  function finish() {
    saveResult('writing', set);
    goals.record(onPaper ? Math.max(1, checks.length) : countSentences(text));
    setStep(2);
  }
  return (
    <PracticeFrame skill="writing" set={set} step={step} steps={2}>
      {step === 0 && (
        <>
          <div>
            <div className="row">
              <h2 id={task.id}>{task.prompt}</h2>
              <Hear text={task.prompt} />
            </div>
            <Help es="Escribe en inglés con tus propias palabras." />
          </div>
          <p>
            <span className="pa-label">You can start with</span>
            {task.starter}
          </p>
          {onPaper ? (
            <div className="row pa-get-paper">
              <Icon name="write" size={34} />
              <div>
                <strong>Get paper and a pencil.</strong>
                <Help es="Busca papel y un lápiz." />
              </div>
              <Hear text="Get paper and a pencil." />
            </div>
          ) : (
            <div>
              <textarea
                className="pa-paper"
                aria-labelledby={task.id}
                rows={7}
                value={text}
                spellCheck={false}
                onChange={(e) => change(e.target.value)}
              />
              <p className="note">
                {words} {words === 1 ? 'word' : 'words'}
              </p>
            </div>
          )}
          <Words words={task.words} />
          <div className="pa-actions">
            <button
              type="button"
              className="btn"
              disabled={!onPaper && words < FEWEST_WORDS}
              onClick={() => setStep(1)}
            >
              {onPaper ? 'I wrote it' : 'Check my writing'}
              <Icon name="next" />
            </button>
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <div>
            <h2>Read your writing. What did you do?</h2>
            <Help es="Lee lo que escribiste y marca lo que hiciste." />
          </div>
          {!onPaper && (
            <div className="pa-source">
              <p>{text}</p>
              <Hear text={text} label="Hear my writing" />
            </div>
          )}
          <div className="pa-options">
            {task.checklist.map((item) => (
              <label key={item} className="pa-option">
                <input
                  type="checkbox"
                  checked={checks.includes(item)}
                  onChange={() =>
                    setChecks(checks.includes(item) ? checks.filter((c) => c !== item) : [...checks, item])
                  }
                />
                <span>{item}</span>
                {onPaper && <Hear text={item} />}
              </label>
            ))}
          </div>
          <div className="pa-actions">
            <button type="button" className="btn quiet" onClick={() => setStep(0)}>
              Change it
            </button>
            <button type="button" className="btn" onClick={finish}>
              I'm done
              <Icon name="next" />
            </button>
          </div>
        </>
      )}
      {step === 2 && (
        <Finished
          goalsMet={goals.met}
          skill="writing"
          title="Great writing!"
          onAgain={() => {
            setChecks([]);
            setStep(0);
          }}
        >
          <div className="pa-source">
            <p>
              <span className="pa-label">Here is one way to answer</span>
              {task.example}
            </p>
            <Hear text={task.example} label="Hear the example" />
          </div>
        </Finished>
      )}
    </PracticeFrame>
  );
}
