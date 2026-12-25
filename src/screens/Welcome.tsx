import { type FormEvent, useState } from 'react';
import { avatars } from '../assets/avatars';
import rocket from '../assets/rocket.svg';
import { type Avatar, type Lang, addProfile, choosePerson, removeProfile, useProfiles } from '../lib/profiles';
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
  const [adding, setAdding] = useState(false);
  return (
    <div className="welcome">
      <header>
        <span className="logo">
          <img src={rocket} alt="" />
          Liftoff
        </span>
        <h1>Learn English a little each day.</h1>
      </header>
      <main>{people.length && !adding ? <Pick onAdd={() => setAdding(true)} /> : <Create onBack={people.length ? () => setAdding(false) : undefined} />}</main>
    </div>
  );
}

function Pick({ onAdd }: { onAdd: () => void }) {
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
              <button
                type="button"
                className="btn quiet small"
                onClick={() => (sure === p.id ? removeProfile(p.id) : setSure(p.id))}
              >
                {sure === p.id ? 'Tap again to remove' : 'Remove'}
              </button>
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
        {editing ? 'Done' : 'Remove a student'}
      </button>
    </>
  );
}

function Create({ onBack }: { onBack?: () => void }) {
  const [lang, setLang] = useState<Lang>('en');
  const [avatar, setAvatar] = useState<Avatar>('rocket');
  const [name, setName] = useState('');
  const es = (text: string) => (lang === 'es' ? <span className="help" lang="es">{text}</span> : null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    addProfile({ lang, avatar, name: name.trim() || names[avatar][0].toUpperCase() + names[avatar].slice(1) });
  };
  return (
    <form onSubmit={submit}>
      <fieldset>
        <legend>1. Pick your language</legend>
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
        <legend>2. Pick your picture {es('Elige tu dibujo')}</legend>
        <div className="faces">
          {(Object.keys(names) as Avatar[]).map((a) => (
            <button key={a} type="button" aria-label={names[a]} aria-pressed={avatar === a} onClick={() => setAvatar(a)}>
              <img src={avatars[a]} alt="" />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>
          <label htmlFor="name">3. Type a first name or nickname {es('Escribe tu nombre o apodo')}</label>
        </legend>
        <input id="name" value={name} maxLength={16} autoComplete="off" onChange={(e) => setName(e.target.value)} />
      </fieldset>
      <div className="row">
        {onBack && (
          <button type="button" className="btn quiet" onClick={onBack}>
            Back
          </button>
        )}
        <button className="btn" type="submit">
          Start <Icon name="next" size={26} width={2.8} />
        </button>
      </div>
      <p className="note">Your name and work stay on this device. {es('Tu nombre y tu trabajo se quedan en este aparato.')}</p>
    </form>
  );
}
