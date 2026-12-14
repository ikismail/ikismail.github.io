import data from '../data/site.json';
import { getCollection, type CollectionEntry } from 'astro:content';

export const site = data;
export const profile = data.profile;
export const SITE_URL = 'https://ikismail.github.io';

/** Drafts show in `astro dev` only, never in the published build. */
export async function getResources(): Promise<CollectionEntry<'resources'>[]> {
  const all = await getCollection('resources', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.hidden);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Pulls the video id out of youtube.com/shorts/<id>, youtu.be/<id> or watch?v=<id>. */
export function youtubeId(url?: string): string | undefined {
  if (!url) return undefined;
  const m = url.match(/(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/);
  return m?.[1];
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
