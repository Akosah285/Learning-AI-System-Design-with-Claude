const paths = {
  arrow: 'M4 9h10M10 4l5 5-5 5',
  back: 'M14 9H4m4-5L3 9l5 5',
  book: 'M9 4C6 2 3 3 2 4v11c2-1 5-1 7 1m0-12c3-2 6-1 7 0v11c-2-1-5-1-7 1V4Z',
  check: 'm4 9 3 3 7-7',
  chevron: 'm6 7 3 3 3-3',
  close: 'm4 4 10 10M14 4 4 14',
  menu: 'M3 5h12M3 9h12M3 13h12',
  moon: 'M15 10A6 6 0 0 1 8 3a6 6 0 1 0 7 7Z',
  sun: 'M9 1v2m0 12v2M1 9h2m12 0h2M3 3l1.5 1.5m9 9L15 15M3 15l1.5-1.5m9-9L15 3M12 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  hint: 'M6 12c0-2-2-2.5-2-5a5 5 0 0 1 10 0c0 2.5-2 3-2 5M6 13h6m-5 3h4',
  lock: 'M5 8V5a4 4 0 0 1 8 0v3M4 8h10v8H4V8Zm5 3v2',
  server: 'M2 3h14v5H2V3Zm0 7h14v5H2v-5ZM5 5.5h.01M5 12.5h.01',
  database: 'M15 4c0 1.1-2.7 2-6 2s-6-.9-6-2 2.7-2 6-2 6 .9 6 2ZM3 4v10c0 1.1 2.7 2 6 2s6-.9 6-2V4M3 9c0 1.1 2.7 2 6 2s6-.9 6-2',
  layers: 'm9 2 7 4-7 4-7-4 7-4ZM2 10l7 4 7-4M2 14l7 4 7-4',
  globe: 'M16 9A7 7 0 1 1 2 9a7 7 0 0 1 14 0ZM2 9h14M9 2c-4 4-4 10 0 14 4-4 4-10 0-14Z',
  user: 'M12 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 16v-2a6 6 0 0 1 12 0v2',
  box: 'm9 2 7 4v8l-7 4-7-4V6l7-4Zm0 8 7-4M2 6l7 4v8',
  branch: 'M4 2v10a3 3 0 0 0 3 3h7M4 5h8a2 2 0 0 0 2-2V2m-3 10 3 3-3 3',
  calculator: 'M3 1h12v16H3V1Zm3 3h6M6 8h.01M12 8h.01M6 11h.01M12 11h.01M6 14h.01M12 14h.01',
  microphone: 'M6 4a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0V4ZM3 8v1a6 6 0 0 0 12 0V8m-6 7v3m-3 0h6',
  replay: 'M1.75 4v4.5h4.5M3.6 12.25a6.75 6.75 0 1 0 1.6-7.02L1.75 8.5',
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
