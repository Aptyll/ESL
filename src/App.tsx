import { GoalsDone, GoalsPage } from './goals';
import { SKILLS, type Skill } from './lesson/content';
import { useCurrentLevel } from './lesson/levels';
import { updateProfile, useProfile } from './lib/profiles';
import { go, useRoute } from './lib/router';
import { PracticeArea } from './practice/PracticeArea';
import { isPracticeRoute, isPracticeSetRoute } from './practice/routes';
import { LessonPage, SkillPage } from './screens/LessonPage';
import { LevelPage } from './screens/LevelPage';
import { stops } from './screens/PathMap';
import { PathPage } from './screens/PathPage';
import { SessionPage } from './session/SessionPage';
import { Welcome } from './screens/Welcome';
import { WordsPage } from './screens/WordsPage';
import { Shell } from './shell/Shell';

export function App() {
  const profile = useProfile();
  const route = useRoute() || 'path';
  const [current] = useCurrentLevel();
  if (!profile) return <Welcome />;

  // Lessons and practice sets fill the screen, without the tabs.
  const lesson = /^lesson-(.+)$/.exec(route)?.[1];
  if (lesson) return <LessonPage key={route} id={lesson} />;
  const review = /^review-(.+)$/.exec(route)?.[1];
  if (review) return <LessonPage key={route} id={review} review />;
  const skill = /^skill-(.+)$/.exec(route)?.[1] as Skill | undefined;
  if (skill && SKILLS.includes(skill)) return <SkillPage key={route} skill={skill} />;

  if (isPracticeSetRoute(route)) return <PracticeArea route={route} />;
  if (route === 'session') return <SessionPage />;

  if (route === 'goals-done') return <GoalsDone level={current} onClose={() => go('today')} />;

  return (
    <Shell route={route} profile={profile} lang={profile.lang} onLang={(lang) => updateProfile({ lang })}>
      {page(route, current)}
    </Shell>
  );
}

function page(route: string, current: number) {
  const level = /^level-([1-6])$/.exec(route)?.[1];
  if (level) return <LevelPage n={Number(level)} />;
  if (isPracticeRoute(route)) return <PracticeArea route={route} />;
  if (route === 'today') return <GoalsPage stop={stops[current - 1]} onStart={(skill) => go(`skill-${skill}`)} />;
  if (route === 'words') return <WordsPage />;
  return <PathPage />;
}
