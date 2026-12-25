import { type FormEvent, useState } from 'react';
import { avatars } from '../assets/avatars';
import {
  type Avatar,
  GRADES,
  type Grade,
  type Lang,
  type Profile,
  addProfile,
  choosePerson,
  removeProfile,
  updateProfile,
  useProfiles,
} from '../lib/profiles';
import { Icon } from '../shell/Icon';
import { Shell } from '../shell/Shell';
import { Hear } from '../shell/ui';
import { PathMap } from './PathMap';
import './welcome.css';

const names: Record<Avatar, string> = {
  rocket: 'Rocket',
  heron: 'Bird',
  tree: 'Tree',
  sun: 'Sun',
  flower: 'Flower',
  mountain: 'Mountain',
};

/** What a visitor sees before choosing a student: the same map and menu, with sign-in where the goals go. */
export function Welcome() {
  const people = useProfiles();
  /** 'new' or the student being changed. */
  const [form, setForm] = useState<'new' | Profile | null>(null);
  const [lang, setLang] = useState<Lang>('en');
  /** Counts taps on things that need a student first. Each one draws the eye to the panel. */
  const [nudge, setNudge] = useState(0);
  const point = () => {
    setNudge((n) => n + 1);
    document.getElementById('start')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  return (
    <Shell route="path" lang={lang} onLang={setLang} onTab={point}>
      <div className="path-page welcome">
        <PathMap current={1} onPick={point}>
          <h1>Learn English a little each day.</h1>
        </PathMap>
        <aside id="start">
          <div key={nudge} className={nudge ? 'nudge' : undefined}>
            {people.length && !form ? (
              <Pick onAdd={() => setForm('new')} onChange={setForm} />
            ) : (
              <StudentForm
                person={form && form !== 'new' ? form : undefined}
                lang={lang}
                onLang={setLang}
                onClose={people.length ? () => setForm(null) : undefined}
              />
            )}
          </div>
        </aside>
      </div>
    </Shell>
  );
}

function Pick({ onAdd, onChange }: { onAdd: () => void; onChange: (p: Profile) => void }) {
  const people = useProfiles();
  const [editing, setEditing] = useState(false);
  const [sure, setSure] = useState<string | null>(null);
  return (
    <div className="pick">
      <div className="row">
        <h2>Who are you?</h2>
        <Hear text="Who are you? Tap your picture." />
      </div>
      <ul className="people">
        {people.map((p) => (
          <li key={p.id}>
            <button type="button" className="person" disabled={editing} onClick={() => choosePerson(p.id)}>
              <img src={avatars[p.avatar]} alt="" />
              {p.name}
            </button>
            {editing && (
              <>
                <button type="button" className="btn quiet small" onClick={() => onChange(p)}>
                  Change
                </button>
                <button
                  type="button"
                  className="btn quiet small"
                  onClick={() => (sure === p.id ? removeProfile(p.id) : setSure(p.id))}
                >
                  {sure === p.id ? 'Tap again to remove' : 'Remove'}
                </button>
              </>
            )}
          </li>
        ))}
        <li>
          <button type="button" className="person" onClick={onAdd}>
            <span className="add">
              <Icon name="plus" size={36} />
            </span>
            New student
          </button>
        </li>
      </ul>
      <button type="button" className="btn quiet small" onClick={() => setEditing(!editing)}>
        {editing ? 'Done' : 'Change or remove a student'}
      </button>
    </div>
  );
}

interface FormProps {
  person?: Profile;
  lang: Lang;
  onLang: (lang: Lang) => void;
  onClose?: () => void;
}
function StudentForm({ person, lang: pageLang, onLang, onClose }: FormProps) {
  const [ownLang, setOwnLang] = useState(person?.lang);
  const lang = ownLang ?? pageLang;
  const [avatar, setAvatar] = useState<Avatar>(person?.avatar ?? 'rocket');
  const [name, setName] = useState(person?.name ?? '');
  const [grade, setGrade] = useState<Grade | null>(person?.grade ?? null);
  const es = (text: string) =>
    lang === 'es' ? (
      <span className="help" lang="es">
        {text}
      </span>
    ) : null;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (grade === null) return;
    const student = { lang, avatar, grade, name: name.trim() || names[avatar] };
    if (person) {
      updateProfile(student, person.id);
      onClose?.();
    } else addProfile(student);
  };
  return (
    <form onSubmit={submit}>
      <div className="langs" role="group" aria-label="Your language">
        {(
          [
            ['en', 'Hello', 'English'],
            ['es', 'Hola', 'Español'],
          ] as const
        ).map(([code, hi, label]) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={lang === code}
            onClick={() => (person ? setOwnLang(code) : onLang(code))}
          >
            <strong>{hi}</strong>
            {label}
          </button>
        ))}
      </div>
      <fieldset>
        <legend className="row">
          <h2>Pick your picture {es('Elige tu dibujo')}</h2>
          <Hear text="Pick your picture." />
        </legend>
        <div className="faces">
          {(Object.keys(names) as Avatar[]).map((a) => (
            <button key={a} type="button" aria-label={names[a]} aria-pressed={avatar === a} onClick={() => setAvatar(a)}>
              <img src={avatars[a]} alt="" />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="row">
          <h2>Pick your grade {es('Elige tu grado')}</h2>
          <Hear text="Pick your grade. What grade are you in?" />
        </legend>
        <div className="grades">
          {GRADES.map((g) => (
            <button
              key={g}
              type="button"
              aria-label={g === 0 ? 'Kindergarten' : `Grade ${g}`}
              aria-pressed={grade === g}
              onClick={() => setGrade(g)}
            >
              {g === 0 ? 'K' : g}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="name">
        <label htmlFor="name">
          First name or nickname {es('Nombre o apodo')}
        </label>
        <input id="name" value={name} maxLength={16} autoComplete="off" onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="row">
        {onClose && (
          <button type="button" className="btn quiet" onClick={onClose}>
            Back
          </button>
        )}
        <button className="btn" type="submit" disabled={grade === null}>
          {person ? 'Save' : 'Start'} <Icon name="next" size={26} width={2.8} />
        </button>
      </div>
      <p className="note">Your name and work stay on this device. {es('Todo se queda en este aparato.')}</p>
    </form>
  );
}
