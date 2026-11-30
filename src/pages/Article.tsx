import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import NumberMark from '../components/NumberMark'
import { pageFrame } from '../components/Layout'
import { articleNumber, articles, formatWhen, type KawenArticle } from '../data/kawen'

export default function Article() {
  const { id } = useParams()
  const article = articles.find((item) => item.id === id)

  useEffect(() => {
    document.title = article ? `${article.title}｜咖闻` : '没有这条｜秋怡'
  }, [article])

  if (!article) {
    return (
      <main className={`${pageFrame} max-w-3xl`}>
        <h1 className="text-[28px] font-normal leading-[1.65] tracking-[0.04em] sm:text-[32px]">没有这条</h1>
        <p className="mt-6 text-[16px] font-normal leading-[1.9] tracking-[0.03em]">
          这页保存的是 2026年11月29日从咖闻抓到的一页条目，这条不在里面。
        </p>
        <Link to="/" className="mt-8 inline-block underline underline-offset-[6px]">
          回到咖闻
        </Link>
      </main>
    )
  }

  return (
    <main className={`${pageFrame} max-w-3xl`}>
      <Link to="/" className="text-[13px] text-muted underline underline-offset-4 hover:opacity-60">
        咖闻
      </Link>
      <h1 className="mt-6 text-[22px] font-normal leading-[1.65] tracking-[0.04em] sm:text-[28px]">{article.title}</h1>
      <NumberMark value={articleNumber(article.id)} />
      <Meta article={article} />
      <p className="mt-8 text-[16px] font-normal leading-[1.9] tracking-[0.03em]">{article.summary}</p>
      {article.reason && (
        <p className="mt-6 border-t border-ink/15 pt-6 text-[16px] font-normal leading-[1.9] tracking-[0.03em]">
          <span className="text-muted">推荐理由 · </span>
          {article.reason}
        </p>
      )}
      <p className="mt-10 text-[14px] leading-relaxed text-muted">
        这条来自咖闻。摘要和评分是项目里的原文，不是本页另写的结论。
      </p>
      <a
        href={article.href}
        className="mt-4 inline-block text-[15px] font-normal underline underline-offset-[6px] hover:opacity-60"
      >
        在咖闻打开
      </a>
    </main>
  )
}

function Meta({ article }: { article: KawenArticle }) {
  const bits = [
    article.source,
    formatWhen(article.publishedAt),
    article.categoryLabel,
    article.selected ? '精选' : null,
    article.score != null ? `咖闻评分 ${article.score}` : null,
  ].filter(Boolean)

  return (
    <p className="mt-6 text-[14px] leading-relaxed text-muted">
      {bits.join(' · ')}
      {article.tags.length > 0 && (
        <span className="mt-2 block">{article.tags.map((tag) => `#${tag}`).join('  ')}</span>
      )}
    </p>
  )
}
