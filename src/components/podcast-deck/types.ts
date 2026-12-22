export interface SlideItem {
  src: string;
  alt: string;
  caption: string;
  isSlide?: boolean;
}

export interface QuoteItem {
  ko: string;
  en?: string;
  who: string;
  url: string;
}

export interface YoutubeItem {
  videoId: string;
  title: string;
  timestamps?: { label: string; seconds: number }[];
}

export interface CompareItem {
  title: string;
  left: { label: string; body: string };
  right: { label: string; body: string };
}

export interface TableItem {
  headers: string[];
  rows: string[][];
}

export interface PillarItem {
  num: string;
  title: string;
  body: string;
}

export interface BlockItem {
  heading: string;
  sourceMeta?: string;
  sourceIds?: string[];
  figures?: SlideItem[];
  quotes?: QuoteItem[];
  youtube?: YoutubeItem;
  compare?: CompareItem;
  bullets?: { lead: string; text: string }[];
  table?: TableItem;
  pillars?: PillarItem[];
  closing?: string;
}

export interface SectionItem {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  summary?: string;
  deckSlides?: SlideItem[];
  blocks: BlockItem[];
}

export interface SourceItem {
  title: string;
  url: string;
  kind: string;
}

export interface PodcastDeckData {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  badge?: string;
  heroSlide?: SlideItem;
  flowSlide?: SlideItem;
  lead: string[];
  keyNumbers?: { value: string; label: string; note?: string }[];
  sections: SectionItem[];
  openQuestions?: { label: string; question: string }[];
  sources: Record<string, SourceItem>;
}
