import { useProfile } from './lib/profiles';
import { useRoute } from './lib/router';
import { Shell } from './shell/Shell';
import { EmptyPage } from './shell/ui';
import { Welcome } from './screens/Welcome';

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
      return <EmptyPage title="Today" />;
    case 'practice':
      return <EmptyPage title="Practice" />;
    case 'words':
      return <EmptyPage title="My words" />;
    default:
      return <EmptyPage title="My path" />;
  }
}
