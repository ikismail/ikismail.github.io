import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getResources, profile } from '../lib/site';

export async function GET(context: APIContext) {
  const resources = (await getResources()).filter((r) => !r.data.draft);
  return rss({
    title: `${profile.name} — Resources`,
    description: 'Prompts, PDFs and links from my reels and shorts.',
    site: context.site!,
    items: resources.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: r.data.date,
      link: `/r/${r.id}`,
      categories: r.data.tags,
    })),
  });
}
