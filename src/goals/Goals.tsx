import { useEffect, useId, useState, type ReactNode } from 'react';
import night from '../assets/scenes/night.svg';
import rocket from '../assets/rocket.svg';
import { useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { Icon, type IconName } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import {
  WEEK_TARGETS,
  isDayComplete,
  isYoung,
  sizesFor,
  skillProgress,
  skillToTryNext,
  todayGoals,
  weekSummary,
  type GoalsState,
  type Skill,
  type Week,
} from './logic';
import { savePlan, saveWeekTarget, useGoals } from './store';
import { DAY_NAMES, DAY_STATUS, SKILL_NAMES, TEXT, daysDone, goalLine, goalsDone, hearGoals, type Line } from './text';
import './goals.css';

interface Props {
  /** Opens practice for one skill. The big button opens the day's session (#session), which picks what comes next. */
  onStart: (skill: Skill) => void;
}
interface SectionProps {
  state: GoalsState;
  now: Date;
}

const ICONS: Record<Skill, IconName> = { listening: 'listen', speaking: 'speak', reading: 'read', writing: 'write' };

/** The current time, refreshed when the student comes back, so a tab left open overnight shows the new day. */
function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return now;
}

function Words({ line }: { line: Line }) {
  return (
    <span className="goals-words">
      {line.en}
      <Help es={line.es} />
    </span>
  );
}

function Heading({ line, hear }: { line: Line; hear: string }) {
  return (
    <div className="goals-heading">
      <h2>
        <Words line={line} />
      </h2>
      <Hear text={hear} />
    </div>
  );
}

function Today({ state, now, onStart }: SectionProps & Props) {
  const goals = todayGoals(state, now);
  const done = goals.filter((g) => g.complete).length;
  const finished = isDayComplete(state, now);
  const next = finished ? undefined : goals.find((g) => !g.complete);
  const started = goals.some((g) => g.done > 0);
  const status = next ? goalsDone(done, goals.length) : TEXT.allDone;
  const button = !next ? TEXT.practiceMore : started ? TEXT.keepGoing : TEXT.start;
  return (
    <section className="goals-card">
      <Heading line={TEXT.today} hear={next ? hearGoals(goals) : TEXT.allDone.en} />
      <p role="status">
        <Words line={status} />
      </p>
      <ul className="goals-list">
        {goals.map((goal) => (
          <li key={goal.skill}>
            <button
              type="button"
              className="goals-goal"
              data-state={goal.complete ? 'done' : goal === next ? 'next' : 'open'}
              onClick={() => onStart(goal.skill)}
            >
              <span className="goals-icon">
                <Icon name={ICONS[goal.skill]} size={28} />
              </span>
              <Words line={goalLine(goal.skill, goal.target)} />
              <span className="goals-count">
                {goal.complete ? (
                  <>
                    <Icon name="check" width={3} />
                    <span className="goals-hidden">done</span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">
                      {goal.done}/{goal.target}
                    </span>
                    <span className="goals-hidden">
                      {goal.done} of {goal.target}
                    </span>
                  </>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="btn goals-start" onClick={() => go('session')}>
        <Words line={button} />
        <Icon name="next" size={26} width={2.8} />
      </button>
    </section>
  );
}

function WeekStrip({ week }: { week: Week }) {
  return (
    <ol className="goals-week">
      {week.days.map((day, i) => (
        <li key={DAY_NAMES[i].en} data-status={day.status} aria-current={day.isToday ? 'date' : undefined}>
          <span className="goals-day">{day.status === 'done' && <Icon name="check" width={3} />}</span>
          <Words line={DAY_NAMES[i]} />
          <span className="goals-hidden">{DAY_STATUS[day.status]}</span>
        </li>
      ))}
    </ol>
  );
}

function ThisWeek({ state, now }: SectionProps) {
  const week = weekSummary(state, now);
  const count = daysDone(week.done, week.target);
  const message = week.complete ? TEXT.weekDone : week.reachable ? TEXT.weekOpen : TEXT.weekNext;
  return (
    <section className="goals-card">
      <Heading line={TEXT.thisWeek} hear={`${count.en}. ${message.en}`} />
      <p>
        <Words line={count} />
      </p>
      <WeekStrip week={week} />
      <p>
        <Words line={message} />
      </p>
    </section>
  );
}

function MySkills({ state, now, onStart }: SectionProps & Props) {
  const progress = skillProgress(state, now);
  const most = Math.max(...progress.map((p) => p.week), 1);
  const next = skillToTryNext(progress);
  return (
    <section className="goals-card">
      <Heading
        line={TEXT.mySkills}
        hear={`${TEXT.skillsNote.en}. ${progress.map((p) => `${SKILL_NAMES[p.skill].en}, ${p.week}.`).join(' ')}`}
      />
      <p>
        <Words line={TEXT.skillsNote} />
      </p>
      <ul className="goals-skills">
        {progress.map(({ skill, week }) => (
          <li key={skill}>
            <span className="goals-icon">
              <Icon name={ICONS[skill]} size={28} />
            </span>
            <Words line={SKILL_NAMES[skill]} />
            <span className="goals-bar" aria-hidden="true">
              <span style={{ width: `${(week / most) * 100}%` }} />
            </span>
            <b>{week}</b>
          </li>
        ))}
      </ul>
      {next && (
        <button type="button" className="goals-try" onClick={() => onStart(next)}>
          <Words line={TEXT.tryNext} />
          <span className="goals-pair">
            <Icon name={ICONS[next]} />
            {SKILL_NAMES[next].en}
          </span>
        </button>
      )}
    </section>
  );
}

interface ChoiceProps<T> {
  title: Line;
  options: { value: T; label: string; content: ReactNode }[];
  isPicked: (value: T) => boolean;
  onPick: (value: T) => void;
}

function Choice<T>({ title, options, isPicked, onPick }: ChoiceProps<T>) {
  const name = useId();
  return (
    <fieldset className="goals-choice">
      <legend>
        <Words line={title} />
      </legend>
      <div>
        {options.map(({ value, label, content }) => (
          <label key={label}>
            <input
              type="radio"
              name={name}
              aria-label={label}
              checked={isPicked(value)}
              onChange={() => onPick(value)}
            />
            <span>{content}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Speaking is always a goal, so the student picks one of the three possible pairs beside it. */
const PAIRS: Skill[][] = [
  ['listening', 'reading'],
  ['listening', 'writing'],
  ['reading', 'writing'],
];

function MyGoals({ state: { plan, weekTarget }, grade }: { state: GoalsState; grade: number }) {
  return (
    <section className="goals-card">
      <Heading line={TEXT.myGoals} hear={`${TEXT.pickSkills.en}. ${TEXT.pickSize.en} ${TEXT.pickDays.en}`} />
      <Choice
        title={TEXT.pickSkills}
        options={PAIRS.map((pair) => ({
          value: pair,
          label: pair.map((s) => SKILL_NAMES[s].en).join(' and '),
          content: pair.map((s) => (
            <span className="goals-pair" key={s}>
              <Icon name={ICONS[s]} />
              {SKILL_NAMES[s].en}
            </span>
          )),
        }))}
        isPicked={(pair) => pair.every((s) => plan.skills.includes(s))}
        onPick={(skills) => savePlan({ ...plan, skills })}
      />
      <Choice
        title={TEXT.pickSize}
        options={sizesFor(grade).map((n) => ({ value: n, label: String(n), content: n }))}
        isPicked={(n) => n === plan.size}
        onPick={(size) => savePlan({ ...plan, size })}
      />
      <Choice
        title={TEXT.pickDays}
        options={WEEK_TARGETS.map((n) => ({ value: n, label: String(n), content: n }))}
        isPicked={(n) => n === weekTarget}
        onPick={saveWeekTarget}
      />
    </section>
  );
}

/** Today's goals and this week, for beside the path. */
export function GoalsSummary({ onStart }: Props) {
  const state = useGoals();
  const now = useNow();
  return (
    <div className="goals">
      <Today state={state} now={now} onStart={onStart} />
      <ThisWeek state={state} now={now} />
    </div>
  );
}

/** The full goals and progress screen. */
export function GoalsPage({ onStart }: Props) {
  const grade = useProfile()?.grade ?? 4;
  const state = useGoals();
  const now = useNow();
  return (
    <div className="goals goals-page">
      <h1 className="goals-hidden">Today</h1>
      <div>
        <Today state={state} now={now} onStart={onStart} />
        <ThisWeek state={state} now={now} />
      </div>
      <div>
        {/* Bars and counts add reading without helping a child of five or six choose what to do. */}
        {!isYoung(grade) && <MySkills state={state} now={now} onStart={onStart} />}
        <MyGoals state={state} grade={grade} />
      </div>
    </div>
  );
}

/** The reward screen, shown once the three goals of the day are done. */
export function GoalsDone({ onClose }: { onClose: () => void }) {
  const state = useGoals();
  const week = weekSummary(state, useNow());
  const message = week.complete ? TEXT.weekDone : TEXT.dayDone;
  return (
    <div className="goals-done">
      <div className="goals-sky" style={{ backgroundImage: `url("${night}")` }}>
        <img src={rocket} alt="" />
      </div>
      <div className="goals-reward">
        <div className="goals-heading">
          <h1>
            <Words line={TEXT.youDidIt} />
          </h1>
          <Hear text={`${TEXT.youDidIt.en} ${message.en}`} />
        </div>
        <p>
          <Words line={message} />
        </p>
        <WeekStrip week={week} />
        <button type="button" className="btn goals-start" onClick={onClose}>
          <Words line={TEXT.seeYou} />
          <Icon name="next" size={26} width={2.8} />
        </button>
      </div>
    </div>
  );
}
