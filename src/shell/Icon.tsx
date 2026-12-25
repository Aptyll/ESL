const paths = {
  listen: 'M4 14v-2a8 8 0 0 1 16 0v2M4.500 14h1.500a1.500 1.500 0 0 1 1.500 1.500V19a1.500 1.500 0 0 1-1.500 1.500H4.500A1.500 1.500 0 0 1 3 19v-3.500A1.500 1.500 0 0 1 4.500 14zM18 14h1.500a1.500 1.500 0 0 1 1.500 1.500V19a1.500 1.500 0 0 1-1.500 1.500H18a1.500 1.500 0 0 1-1.500-1.500v-3.500A1.500 1.500 0 0 1 18 14z',
  speak: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11.500a7 7 0 0 0 14 0M12 18.500V22',
  write: 'M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500',
  read: 'M12 6c-2-1.700-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .3-9 2zM12 6v14',
  sound: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  sun: 'M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',
  close: 'M6 6l12 12M18 6L6 18',
  next: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  words: 'M4 18L8.500 6 13 18M5.500 14h6M17.500 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6M20.500 11.500V18',
  stop: 'M7 7h10v10H7z',
  play: 'M8 5l11 7-11 7z',
  again: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5',
  plus: 'M12 5v14M5 12h14',
} as const;
export type IconName = keyof typeof paths;

export function Icon({ name, size = 24, width = 2 }: { name: IconName; size?: number; width?: number }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
