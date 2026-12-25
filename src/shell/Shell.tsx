import type { ReactNode } from 'react';
import rocket from '../assets/rocket.svg';
import { avatars } from '../assets/avatars';
import { type Lang, type Profile, signOut } from '../lib/profiles';
import { go } from '../lib/router';
import { Icon, type IconName } from './Icon';

const tabs: { route: string; icon: IconName; label: string }[] = [
  { route: 'path', icon: 'map', label: 'My path' },
  { route: 'today', icon: 'sun', label: 'Today' },
  { route: 'practice', icon: 'read', label: 'Practice' },
  { route: 'words', icon: 'words', label: 'My words' },
];

interface Props {
  route: string;
  /** Missing until a student is chosen. */
  profile?: Profile;
  lang: Lang;
  onLang: (lang: Lang) => void;
  /** Given while no student is chosen: called instead of opening the tab. */
  onTab?: () => void;
  children: ReactNode;
}

export function Shell({ route, profile, lang, onLang, onTab, children }: Props) {
  const es = lang === 'es';
  return (
    <div className="shell">
      <header className="topbar">
        <a className="logo" href="#path">
          <img src={rocket} alt="" />
          Liftoff
        </a>
        <nav className="tabs" aria-label="Main">
          {tabs.map((t) => (
            <a key={t.route}
              href={`#${t.route}`}
              onClick={
                onTab &&
                ((e) => {
                  e.preventDefault();
                  onTab();
                })
              }
              aria-current={route === t.route || route.startsWith(`${t.route}-`) ? 'page' : undefined}>
              <span className="tab-icon">
                <Icon name={t.icon} />
              </span>
              {t.label}
            </a>
          ))}
        </nav>
        <div className="who">
          <button
            type="button"
            className="lang"
            aria-pressed={es}
            aria-label="Help in Spanish"
            onClick={() => onLang(es ? 'en' : 'es')}
          >
            <Icon name="globe" size={22} />
            <span lang="es">Español</span>
          </button>
          {profile && (
            <button
              type="button"
              className="me"
              aria-label={`${profile.name}. Change student`}
              onClick={() => {
                signOut();
                go('');
              }}
            >
              <img src={avatars[profile.avatar]} alt="" />
            </button>
          )}
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
