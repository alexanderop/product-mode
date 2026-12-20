import { getCollection, type CollectionEntry } from 'astro:content'
import { markdown } from '../../markdown'

export async function getStaticPaths() {
  return (await getCollection('docs')).map(entry => ({
    params: { slug: entry.id || 'index' }, props: entry,
  }))
}

export function GET({ props }: { props: CollectionEntry<'docs'> }) {
  return new Response(markdown(props), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
