import { GoalsPage } from './goals';
import { SKILLS, type Skill } from './lesson/content';
import { useProfile } from './lib/profiles';
import { go, useRoute } from './lib/router';
import { LessonPage, SkillPage } from './screens/LessonPage';
import { LevelPage } from './screens/LevelPage';
import { PathPage } from './screens/PathPage';
import { Welcome } from './screens/Welcome';
import { WordsPage } from './screens/WordsPage';
import { Shell } from './shell/Shell';
import { EmptyPage } from './shell/ui';

export function App() {
  const profile = useProfile();
  const route = useRoute() || 'path';
  if (!profile) return <Welcome />;

  // Lessons fill the screen, without the tabs.
  const lesson = /^lesson-(.+)$/.exec(route)?.[1];
  if (lesson) return <LessonPage key={route} id={lesson} />;
  const skill = /^skill-(.+)$/.exec(route)?.[1] as Skill | undefined;
  if (skill && SKILLS.includes(skill)) return <SkillPage key={route} skill={skill} />;

  return (
    <Shell route={route} profile={profile}>
      {page(route)}
    </Shell>
  );
}

function page(route: string) {
  const level = /^level-([1-6])$/.exec(route)?.[1];
  if (level) return <LevelPage n={Number(level)} />;
  if (route === 'practice' || route.startsWith('practice-')) return <EmptyPage title="Practice" />;
  if (route === 'today') return <GoalsPage onStart={(skill) => go(`skill-${skill}`)} />;
  if (route === 'words') return <WordsPage />;
  return <PathPage />;
}
