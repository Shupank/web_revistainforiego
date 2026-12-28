import { getCollection, type CollectionEntry } from 'astro:content';

export async function GET() {
  const articulos = await getCollection('articulos');

  const data = articulos.map((post: CollectionEntry<'articulos'>) => ({
    title: post.data.title,
    excerpt: post.data.excerpt ?? '',
    category: post.data.category ?? '',
    slug: post.slug,
    url: `/articulos/${post.slug}`,
  }));

  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
