export type Group = 'mac' | 'spark' | 'pro' | 'own' | 'plain';
export type Status = 'ok' | 'alt' | 'no' | 'na';

export interface Link { label: string; url: string }
export interface Source { id: string; title: string; publisher: string; url: string; note?: string }
export interface NumberedSource extends Source { number: number }

export interface CellObject {
  status?: Status;
  label?: string;
  main?: string;
  small?: string;
  links?: Link[];
  image?: string;
  imageAlt?: string;
}
export type Cell = string | CellObject;

export interface TableBlock {
  type: 'table';
  title?: string;
  lead?: string;
  columns: string[];
  rows: { cells: Cell[]; tone?: 'own' | 'pick' }[];
  notes?: string[];
  sourceIds?: string[];
  compact?: boolean;
}
export interface BarItem { name: string; small?: string; value?: number; display: string; group: Group; note?: string; estimated?: boolean }
export interface BarsBlock {
  type: 'bars';
  title: string;
  unit: string;
  max: number;
  items: BarItem[];
  legend: { group: Group; label: string }[];
  note?: string;
  sourceIds?: string[];
}
export interface OptionItem {
  rank: string;
  pick?: boolean;
  group: Group;
  title: string;
  price: string;
  priceNote: string;
  image: string;
  imageAlt: string;
  buy: Link[];
  facts: [string, string][];
  pros: string[];
  cons: string[];
  notes?: string[];
}
export interface OptionsBlock { type: 'options'; items: OptionItem[] }
export interface ListBlock { type: 'list'; title: string; items: string[]; sourceIds?: string[]; jump?: { tab: string; label: string } }
export interface CardItem {
  kicker?: string;
  title: string;
  body: string;
  effects?: [string, string][];
  sourceIds?: string[];
  versus?: { a: { label: string; group: Group; text: string }; b: { label: string; group: Group; text: string } };
}
export interface CardsBlock { type: 'cards'; title?: string; columns: number; items: CardItem[] }
export interface FlowBlock { type: 'flow'; title: string; items: { title: string; body: string; small: string; reduce: string }[] }
export interface MediaItem { title: string; creator: string; url: string; poster: string; posterAlt: string; caption: string; conditions: string; watch: string[] }
export interface MediaBlock { type: 'media'; title: string; lead: string; items: MediaItem[]; sourceIds?: string[] }
export interface StepsBlock { type: 'steps'; title: string; items: { title: string; body: string }[]; note?: string; sourceIds?: string[] }
export interface PairBlock { type: 'pair'; blocks: Block[] }
export type Block = TableBlock | BarsBlock | OptionsBlock | ListBlock | CardsBlock | FlowBlock | MediaBlock | StepsBlock | PairBlock;

export interface Tab { id: string; label: string; detail: string; eyebrow: string; heading: string; lead: string; blocks: Block[] }
export interface HardwareGuide {
  meta: {
    slug: string;
    title: string;
    subtitle: string;
    date: string;
    coverImage: string;
    candidates: string[];
    slate: [string, string][];
    fx: { krwPerUsd: number; asOf: string; spot: string; note: string };
  };
  hook: { badge: string; title: string; body: string; stats: { value: string; label: string; note: string; group: Group }[] };
  opening: { question: string; script: string; bullets: string[] };
  tabs: Tab[];
  sources: Source[];
}
