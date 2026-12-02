import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, locales, type Locale } from '../i18n/config';
import type { ToolCategory } from '../tools/types';

export type ToolCopy = CollectionEntry<'tools'>;
export type GuideCopy = CollectionEntry<'guides'>;
export type HubCopy = CollectionEntry<'hubs'>;
export type FaqCopy = CollectionEntry<'faq'>;

/** Prefer the requested locale, then fall back to English until Phase 7. */
function pickLocalized<T extends { data: { locale: Locale } }>(
  entries: T[],
  locale: Locale,
): T | undefined {
  return (
    entries.find((entry) => entry.data.locale === locale) ??
    entries.find((entry) => entry.data.locale === defaultLocale)
  );
}

export async function getToolCopy(locale: Locale, toolId: string): Promise<ToolCopy> {
  const entries = await getCollection('tools', (entry) => entry.data.toolId === toolId);
  const copy = pickLocalized(entries, locale);

  if (!copy) throw new Error(`Missing content for tool "${toolId}"`);
  return copy;
}

export async function getHubCopy(locale: Locale, category: ToolCategory): Promise<HubCopy> {
  const entries = await getCollection('hubs', (entry) => entry.data.category === category);
  const copy = pickLocalized(entries, locale);

  if (!copy) throw new Error(`Missing hub content for "${category}"`);
  return copy;
}

export async function getGuideCopy(locale: Locale, slug: string): Promise<GuideCopy> {
  const entries = await getCollection('guides', (entry) => entry.data.slug === slug);
  const copy = pickLocalized(entries, locale);

  if (!copy) throw new Error(`Missing guide "${slug}"`);
  return copy;
}

export async function getFaqCopy(locale: Locale): Promise<FaqCopy> {
  const entries = await getCollection('faq');
  const copy = pickLocalized(entries, locale);

  if (!copy) throw new Error('Missing FAQ content');
  return copy;
}

/** Every guide once, localized where a translation exists. */
export async function listGuides(locale: Locale): Promise<GuideCopy[]> {
  const entries = await getCollection('guides');
  const bySlug = new Map<string, GuideCopy>();

  for (const entry of entries) {
    if (entry.data.locale === defaultLocale) bySlug.set(entry.data.slug, entry);
  }

  for (const entry of entries) {
    if (entry.data.locale === locale) bySlug.set(entry.data.slug, entry);
  }

  return [...bySlug.values()].sort((a, b) => a.data.title.localeCompare(b.data.title));
}

function orderedLocales(present: Set<Locale>): Locale[] {
  return locales.filter((locale) => present.has(locale));
}

/** Locales with genuine copy for this tool. Fallback pages are not included. */
export async function getToolLocales(toolId: string): Promise<Locale[]> {
  const entries = await getCollection('tools', (entry) => entry.data.toolId === toolId);
  return orderedLocales(new Set(entries.map((entry) => entry.data.locale)));
}

/** Locales with genuine copy for this category hub. */
export async function getHubLocales(category: ToolCategory): Promise<Locale[]> {
  const entries = await getCollection('hubs', (entry) => entry.data.category === category);
  return orderedLocales(new Set(entries.map((entry) => entry.data.locale)));
}

/** Locales with genuine copy for this guide. */
export async function getGuideLocales(slug: string): Promise<Locale[]> {
  const entries = await getCollection('guides', (entry) => entry.data.slug === slug);
  return orderedLocales(new Set(entries.map((entry) => entry.data.locale)));
}

/** Locales with genuine FAQ copy. Fallback pages are not included. */
export async function getFaqLocales(): Promise<Locale[]> {
  const entries = await getCollection('faq');
  return orderedLocales(new Set(entries.map((entry) => entry.data.locale)));
}
