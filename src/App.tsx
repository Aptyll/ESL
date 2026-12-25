import { useProfile } from './lib/profiles';
import { go, useRoute } from './lib/router';
import { Shell } from './shell/Shell';
import { EmptyPage } from './shell/ui';
import { Welcome } from './screens/Welcome';
import { GoalsPage } from './goals';
import { PracticeArea } from './practice/PracticeArea';
import { isPracticeRoute } from './practice/routes';

export function App() {
  const profile = useProfile();
  const route = useRoute() || 'path';
  if (!profile) return <Welcome />;
  return (
    <Shell route={route} profile={profile}>
      {page(route)}
    </Shell>
  );
}

function page(route: string) {
  if (isPracticeRoute(route)) return <PracticeArea route={route} />;
  switch (route) {
    case 'today':
      return <GoalsPage onStart={(skill) => go(`skill-${skill}`)} />;
    case 'words':
      return <EmptyPage title="My words" />;
    default:
      return <EmptyPage title="My path" />;
  }
}
