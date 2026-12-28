export type LogKind = 'employee' | 'board' | 'note' | 'toEmployee' | 'poem' | 'event';

export interface LogLine {
  time: string;
  who: string;
  to: string;
  kind: LogKind;
  ko: string;
  en?: string;
}

export interface ReplayLine {
  /** MM-DD HH:MM, 미국 서부 시간 */
  t: string;
  kind: LogKind;
  who: string;
  ko: string;
  posts: number;
  event?: boolean;
}

export interface WhyItem {
  tag: string;
  claim: string;
  text: string;
}

export interface SceneImage {
  src: string;
  alt: string;
  caption: string;
  href?: string;
  hrefLabel?: string;
}

export interface SceneAudio {
  src: string;
  title: string;
  by: string;
  note: string;
}

export interface Quote {
  who: string;
  role: string;
  ko: string;
  en?: string;
  source: string;
  url: string;
}

export interface Scene {
  id: string;
  group: string;
  clock: string;
  tab: string;
  title: string;
  minutes: number;
  optional?: boolean;
  script: string[];
  log?: LogLine[];
  images?: SceneImage[];
  audio?: SceneAudio[];
  widget?: 'love' | 'choice' | 'rings' | 'codes' | 'activity';
  table?: { caption: string; head: string[]; rows: string[][] };
  stats?: { value: string; label: string }[];
  note?: { title: string; text: string };
  embed?: { kind: string; title: string; text: string; src: string; button: string; ratio: string };
  why?: { q: string; items: WhyItem[]; bottom: string };
  theories?: { name: string; fits: string; hole: string; by: string }[];
  aside?: string;
  quotes?: Quote[];
  weak?: string;
  ask: string;
  tweets: string[];
}

export interface Tweet {
  id: string;
  handle: string;
  name: string;
  who: string;
  date: string;
  en: string;
  ko: string;
}

export interface Discuss {
  title: string;
  setup: string;
  a: { label: string; text: string };
  b: { label: string; text: string };
  follow: string[];
}

export interface WeddingData {
  meta: { slug: string; title: string; subtitle: string; description: string; date: string; timeNote: string };
  hook: { stats: { value: string; label: string }[]; quoteKo: string; quoteEn: string; quoteWho: string; ask: string };
  opening: string[];
  openingMinutes: number;
  summary: { when: string; text: string; to: string }[];
  cast: { name: string; alias: string; role: string }[];
  castNote: string;
  terms: { term: string; text: string }[];
  replay: ReplayLine[];
  scenes: Scene[];
  reactions: Scene[];
  discussIntro: string[];
  discuss: Discuss[];
  discussMinutes: number;
  closing: { script: string[] };
  sourceGroups: { title: string; items: { label: string; note: string; url: string }[] }[];
  caveats: string[];
}

export interface ChartData {
  source: string;
  love: { t: string; posts: number; love: number; en: number; zh: number }[];
  activity: { t: string; v: number[] | null }[];
  people: { id: number; en: string; ko: string; session: string }[];
  /** [첫 번째, 두 번째, 반지 여부, 키스 횟수] */
  pairs: number[][];
}
