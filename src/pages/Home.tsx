import { Link } from 'react-router-dom'
import pourOver from '../assets/pour-over.jpg'
import beans from '../assets/coffee-beans.jpg'
import NumberMark from '../components/NumberMark'
import { pageFrame, pageTitle } from '../components/Layout'
import { articleNumber, formatWhen, kawenMeta, readingOrder, type KawenArticle } from '../data/kawen'

const ordered = readingOrder()
const featured = ordered.slice(0, 3)
const rest = ordered.slice(3)

export default function Home() {
  const [lead, origin, note] = featured

  return (
    <main className={pageFrame}>
      <header className="max-w-5xl">
        <h1 className={pageTitle}>咖闻</h1>
        <p className="mt-4 text-[16px] font-normal leading-[1.9] tracking-[0.03em]">
          把分散的咖啡资讯，整理成清晰的阅读。
        </p>
        <p className="mt-7 text-[13px] leading-none text-muted">阅读排版 · 咖闻条目</p>
      </header>

      <section className="mt-8 grid items-stretch gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.96fr)] lg:gap-11">
        {lead && (
          <Link
            to={`/read/${lead.id}`}
            className="group relative block min-h-[440px] overflow-hidden bg-paper lg:h-[560px]"
          >
            <img
              src={pourOver}
              alt="为本页制作的手冲咖啡静物，不是新闻配图"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="relative w-full max-w-[420px] p-6 sm:p-8">
              <h2 className="text-[22px] font-normal leading-[1.65] tracking-[0.06em]">
                <HeroTitle title={lead.title} />
              </h2>
              <NumberMark value="01" />
            </div>
          </Link>
        )}

        <div className="flex h-full flex-col border-t border-ink/20">
          {origin && (
            <Link
              to={`/read/${origin.id}`}
              className="grid flex-1 grid-cols-[104px_minmax(0,1fr)] content-start items-start gap-4 border-b border-ink/20 py-5 hover:opacity-75 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-5"
            >
              <img src={beans} alt="为本页制作的咖啡豆静物，不是新闻配图" className="aspect-square w-full object-cover" />
              <div className="min-w-0">
                <h2 className="text-[16px] font-normal leading-[1.65] tracking-[0.04em]">{origin.title}</h2>
                <NumberMark value="02" />
              </div>
            </Link>
          )}

          {note && (
            <Link to={`/read/${note.id}`} className="flex flex-1 flex-col justify-start py-7 hover:opacity-75 sm:py-8">
              <h2 className="text-[17px] font-normal leading-[1.65] tracking-[0.05em]">{note.title}</h2>
              <NumberMark value="03" />
            </Link>
          )}
          <div className="border-b border-ink/20" />
        </div>
      </section>

      <section className="mt-14 max-w-3xl lg:mt-16">
        <h2 className="text-[13px] text-muted">更多条目</h2>
        <ol className="mt-2">
          {rest.map((item) => (
            <li key={item.id} className="border-t border-ink/15">
              <StoryRow item={item} />
            </li>
          ))}
          <li className="border-t border-ink/15" />
        </ol>
      </section>

      <footer className="mt-10 max-w-3xl text-[13px] leading-relaxed">
        <p>
          以上标题、摘要与时间来自咖闻正在运行的列表
          {' '}
          <a className="underline underline-offset-4 hover:opacity-60" href={kawenMeta.sourceUrl}>
            {kawenMeta.sourceUrl}
          </a>
          ，于 {formatWhen(kawenMeta.fetchedAt)} 抓取这一页（{kawenMeta.shown} 条，接口标注共 {kawenMeta.total} 条）。原文版权归各来源。
        </p>
        <p className="mt-2">版式里的两张照片是为本页制作的静物，不是新闻配图。</p>
      </footer>
    </main>
  )
}

function HeroTitle({ title }: { title: string }) {
  const breakAfter = '葡萄酒——'
  const index = title.indexOf(breakAfter)
  if (index === -1) return title
  const cut = index + breakAfter.length
  return (
    <>
      {title.slice(0, cut)}
      <br />
      {title.slice(cut)}
    </>
  )
}

function StoryRow({ item }: { item: KawenArticle }) {
  return (
    <Link to={`/read/${item.id}`} className="block py-5 hover:opacity-70">
      <div className="text-[13px] leading-none tracking-[0.08em] text-accent">{articleNumber(item.id)}</div>
      <h3 className="mt-3 text-[16px] font-normal leading-[1.65] tracking-[0.04em]">{item.title}</h3>
      <p className="mt-2 text-[13px] text-muted">
        {item.source} · {formatWhen(item.publishedAt)}
      </p>
    </Link>
  )
}
