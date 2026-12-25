import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { Diagram } from './Diagram';
import { Finished, PracticeFrame } from './PracticeFrame';
import { saveResult } from './progress';
import { SoundCard } from '../sound/SoundCard';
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

export function ChoicePractice(props: {
  skill: 'listening' | 'reading';
  set: PracticeSet;
  questions: ChoiceQuestion[];
}) {
  const { skill, set, questions } = props;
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
  const pictures = question.pictures;
  const listening = skill === 'listening';
  const [ask, askEs] = pictures
    ? ['Listen. Tap the picture.', 'Escucha. Toca el dibujo.']
    : ['Listen. Tap the answer.', 'Escucha. Toca la respuesta.'];
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const wasRight = picked === question.answer;
  const next = useRef<HTMLButtonElement>(null);
  const choices = useRef<HTMLDivElement>(null);
  // The explanation covers part of a phone's screen, so bring the right answer above it.
  useEffect(() => {
    if (!checked) return;
    next.current?.focus({ preventScroll: true });
    choices.current?.querySelector('.is-answer')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [checked]);

  return (
    <div className={pictures ? 'pa-question pa-with-pictures' : 'pa-question'}>
      {listening && (
        <div className="pa-hearing">
          <div>
            <div className="row">
              <h1 className="pa-ask">{ask}</h1>
              {readChoices && <Hear text={ask!} label="Hear what to do" />}
            </div>
            <Help es={askEs} />
          </div>
          <SoundCard
            lines={pictures ? [question.source, question.question] : [question.source]}
            intro={readChoices ? ask : undefined}
            reveal={checked}
          />
        </div>
      )}
      {!listening && (
        <div className="pa-source">
          <p>{question.source}</p>
          {checked && <Hear text={question.source} label="Hear the text" />}
        </div>
      )}
      {!pictures && (
        <div className="row">
          <h2 id={question.id}>{question.question}</h2>
          {(listening || readChoices || checked) && <Hear text={question.question} />}
        </div>
      )}
      <div
        className={pictures ? 'pa-pictures' : 'pa-options'}
        ref={choices}
        role="radiogroup"
        aria-label={pictures ? ask : undefined}
        aria-labelledby={pictures ? undefined : question.id}
      >
        {options.map((option) => {
          const picture = pictures?.[option];
          const input = (
            <input
              type="radio"
              name={question.id}
              checked={picked === option}
              disabled={checked}
              aria-label={picture && option}
              onChange={() => setPicked(option)}
            />
          );
          const state = checked ? mark(option, picked, question.answer) : '';
          if (picture)
            return (
              <label key={option} className={`pa-picture ${state}`}>
                {input}
                <Diagram spec={picture} />
                {(option === picked || state === 'is-answer') && (
                  <span className="pa-badge">
                    <Icon name={state === 'is-wrong' ? 'close' : 'check'} size={20} width={3.5} />
                  </span>
                )}
              </label>
            );
          return (
            <div key={option} className="pa-choice">
              <label className={`pa-option ${state}`}>
                {input}
                <span>{option}</span>
                {checked && option === question.answer && <Icon name="check" width={3} />}
                {checked && option === picked && !wasRight && <Icon name="close" width={3} />}
              </label>
              {readChoices && (listening || checked) && <Hear text={option} />}
            </div>
          );
        })}
      </div>
      <div className="pa-foot">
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
              Check my answer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function mark(option: string, picked: string | null, answer: string) {
  if (option === answer) return 'is-answer';
  return option === picked ? 'is-wrong' : 'is-rest';
}
