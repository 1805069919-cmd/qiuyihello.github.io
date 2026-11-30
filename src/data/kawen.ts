import snapshot from './kawen.json' with { type: 'json' }

export type KawenArticle = {
  id: string
  title: string
  summary: string
  reason: string | null
  source: string
  publishedAt: string
  category: string | null
  categoryLabel: string | null
  tags: string[]
  score: number | null
  selected: boolean
  href: string
}

export type KawenMeta = {
  sourceUrl: string
  projectUrl: string
  fetchedAt: string
  freshness: string
  total: number
  page: number
  pageCount: number
  shown: number
}

export const kawenMeta = snapshot.meta as KawenMeta
export const articles = snapshot.articles as KawenArticle[]
export const featuredIds = snapshot.featuredIds as string[]

export function readingOrder(list: KawenArticle[] = articles) {
  const featured = featuredIds
    .map((id) => list.find((item) => item.id === id))
    .filter((item): item is KawenArticle => Boolean(item))
  const rest = list.filter((item) => !featuredIds.includes(item.id))
  return [...featured, ...rest]
}

export function articleNumber(id: string) {
  const index = readingOrder().findIndex((item) => item.id === id)
  return index >= 0 ? String(index + 1).padStart(2, '0') : ''
}

export function formatWhen(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}
