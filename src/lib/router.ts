import { useSyncExternalStore } from 'react';

/**
 * Pages are plain #names (#path, #today, #level-1, #lesson-hello-1), so links work on any static
 * host and the Back button behaves. Use letters, digits and hyphens only.
 */
const read = () => location.hash.slice(1);
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};

export const useRoute = () => useSyncExternalStore(subscribe, read);

export function go(name: string) {
  if (read() === name) return;
  location.hash = name;
  scrollTo(0, 0);
}
