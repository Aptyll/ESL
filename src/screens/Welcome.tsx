import { type FormEvent, useState } from 'react';
import { avatars } from '../assets/avatars';
import rocket from '../assets/rocket.svg';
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
import { Hear } from '../shell/ui';

const names: Record<Avatar, string> = {
  rocket: 'rocket',
  heron: 'bird',
  tree: 'tree',
  sun: 'sun',
  flower: 'flower',
  mountain: 'mountain',
};

export function Welcome() {
  const people = useProfiles();
  /** 'new' or the student being changed. */
  const [form, setForm] = useState<'new' | Profile | null>(null);
  const close = () => setForm(null);
  return (
    <div className="welcome">
      <header>
        <span className="logo">
          <img src={rocket} alt="" />
          Liftoff
        </span>
        <h1>Learn English a little each day.</h1>
      </header>
      <main>
        {people.length && !form ? (
          <Pick onAdd={() => setForm('new')} onChange={setForm} />
        ) : (
          <StudentForm person={form && form !== 'new' ? form : undefined} onClose={people.length ? close : undefined} />
        )}
      </main>
    </div>
  );
}

function Pick({ onAdd, onChange }: { onAdd: () => void; onChange: (p: Profile) => void }) {
  const people = useProfiles();
  const [editing, setEditing] = useState(false);
  const [sure, setSure] = useState<string | null>(null);
  return (
    <>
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
              <Icon name="plus" size={40} />
            </span>
            New student
          </button>
        </li>
      </ul>
      <button type="button" className="btn quiet small" onClick={() => setEditing(!editing)}>
        {editing ? 'Done' : 'Change or remove a student'}
      </button>
    </>
  );
}

function StudentForm({ person, onClose }: { person?: Profile; onClose?: () => void }) {
  const [lang, setLang] = useState<Lang>(person?.lang ?? 'en');
  const [avatar, setAvatar] = useState<Avatar>(person?.avatar ?? 'rocket');
  const [name, setName] = useState(person?.name ?? '');
  const [grade, setGrade] = useState<Grade | null>(person?.grade ?? null);
  const es = (text: string) => (lang === 'es' ? <span className="help" lang="es">{text}</span> : null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (grade === null) return;
    const student = { lang, avatar, grade, name: name.trim() || names[avatar][0].toUpperCase() + names[avatar].slice(1) };
    if (person) {
      updateProfile(student, person.id);
      onClose?.();
    } else addProfile(student);
  };
  return (
    <form onSubmit={submit}>
      <fieldset>
        <legend className="row">1. Pick your language <Hear text="Pick your language." /></legend>
        <div className="langs">
          {(
            [
              ['en', 'Hello', 'English'],
              ['es', 'Hola', 'Español'],
            ] as const
          ).map(([code, hi, label]) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
              <strong>{hi}</strong>
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="row">
          <span>2. Pick your picture {es('Elige tu dibujo')}</span>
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
          <span>3. Pick your grade {es('Elige tu grado')}</span>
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
      <fieldset>
        <legend>
          <label htmlFor="name">4. Type a first name or nickname {es('Escribe tu nombre o apodo')}</label>
        </legend>
        <input id="name" value={name} maxLength={16} autoComplete="off" onChange={(e) => setName(e.target.value)} />
      </fieldset>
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
      <p className="note">Your name and work stay on this device. {es('Tu nombre y tu trabajo se quedan en este aparato.')}</p>
    </form>
  );
}
