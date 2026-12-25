import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { onSoundChange, soundBroken, speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { Finished, PracticeFrame } from './PracticeFrame';
import { saveResult } from './progress';
import { useGoals } from './useGoals';
import type { ChoiceQuestion, PracticeSet } from './types';

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function ChoicePractice({ skill, set }: { skill: 'listening' | 'reading'; set: PracticeSet }) {
  const questions = set[skill];
  const goals = useGoals(skill);
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const question = questions[index];

  function next(wasRight: boolean) {
    const total = right + (wasRight ? 1 : 0);
    setRight(total);
    goals.record(1);
    setIndex(index + 1);
    if (index + 1 === questions.length) saveResult(skill, set, total);
  }
  return (
    <PracticeFrame skill={skill} set={set} step={index} steps={questions.length}>
      {question ? (
        <Question
          key={question.id}
          skill={skill}
          question={question}
          readChoices={set.grades === 'K' || set.grades === '1'}
          onNext={next}
        />
      ) : (
        <Finished
          goalsMet={goals.met}
          skill={skill}
          title={right === 0 ? 'Good try! Do it again?' : `You got ${right} of ${questions.length} right!`}
          onAgain={() => {
            setIndex(0);
            setRight(0);
          }}
        />
      )}
    </PracticeFrame>
  );
}

function Question(props: {
  skill: 'listening' | 'reading';
  question: ChoiceQuestion;
  /** The youngest students can hear every choice. */
  readChoices: boolean;
  onNext: (wasRight: boolean) => void;
}) {
  const { skill, question, readChoices, onNext } = props;
  const options = useMemo(() => shuffle([question.answer, ...question.distractors]), [question]);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const noSound = useSyncExternalStore(onSoundChange, soundBroken);
  const wasRight = picked === question.answer;
  const next = useRef<HTMLButtonElement>(null);
  // The explanation opens below the choices, which is off the screen on a phone.
  useEffect(() => {
    if (!checked) return;
    next.current?.focus({ preventScroll: true });
    next.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [checked]);

  return (
    <>
      {skill === 'listening' && (
        <button type="button" className="btn pa-play" onClick={() => void speak(question.source)}>
          <Icon name="sound" size={30} />
          Listen
        </button>
      )}
      {(skill === 'reading' || checked || noSound) && (
        <div className="pa-source">
          <p>{question.source}</p>
          {checked && <Hear text={question.source} label="Hear the text" />}
        </div>
      )}
      <div className="row">
        <h2 id={question.id}>{question.question}</h2>
        {(skill === 'listening' || readChoices || checked) && <Hear text={question.question} />}
      </div>
      <div className="pa-options" role="radiogroup" aria-labelledby={question.id}>
        {options.map((option) => (
          <div key={option} className="pa-choice">
            <label className={`pa-option ${checked ? mark(option, picked, question.answer) : ''}`}>
              <input
                type="radio"
                name={question.id}
                checked={picked === option}
                disabled={checked}
                onChange={() => setPicked(option)}
              />
              <span>{option}</span>
              {checked && option === question.answer && <Icon name="check" width={3} />}
              {checked && option === picked && !wasRight && <Icon name="close" width={3} />}
            </label>
            {readChoices && (skill === 'listening' || checked) && <Hear text={option} />}
          </div>
        ))}
      </div>
      <div role="status">
        {checked && (
          <div className={`pa-feedback ${wasRight ? 'is-right' : ''}`}>
            <strong>{wasRight ? 'Yes!' : 'Not yet.'}</strong>
            <Help es={wasRight ? '¡Sí!' : 'Todavía no. Mira la respuesta correcta.'} />
            <div className="row">
              <p>{question.why}</p>
              <Hear text={question.why} label="Hear why" />
            </div>
          </div>
        )}
      </div>
      <div className="pa-actions">
        {checked ? (
          <button ref={next} type="button" className="btn" onClick={() => onNext(wasRight)}>
            Next
            <Icon name="next" />
          </button>
        ) : (
          <button type="button" className="btn" disabled={picked === null} onClick={() => setChecked(true)}>
            Check
          </button>
        )}
      </div>
    </>
  );
}

function mark(option: string, picked: string | null, answer: string) {
  if (option === answer) return 'is-answer';
  return option === picked ? 'is-wrong' : 'is-rest';
}
