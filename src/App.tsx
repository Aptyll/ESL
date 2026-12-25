import { useProfile } from './lib/profiles';
import { go, useRoute } from './lib/router';
import { Shell } from './shell/Shell';
import { EmptyPage } from './shell/ui';
import { Welcome } from './screens/Welcome';
import { GoalsDone, GoalsPage } from './goals';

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
  switch (route) {
    case 'today':
      return <GoalsPage onStart={(skill) => go(`skill-${skill}`)} />;
    case 'goals-done':
      return <GoalsDone onClose={() => go('today')} />;
    case 'practice':
      return <EmptyPage title="Practice" />;
    case 'words':
      return <EmptyPage title="My words" />;
    default:
      return <EmptyPage title="My path" />;
  }
}
