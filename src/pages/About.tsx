import { Link } from 'react-router-dom'
import { pageFrame } from '../components/Layout'
import { kawenMeta } from '../data/kawen'

export default function About() {
  return (
    <main className={`${pageFrame} max-w-3xl`}>
      <h1 className="text-[52px] font-black leading-none tracking-tight sm:text-[64px]">关于</h1>
      <p className="mt-8 text-[22px] font-bold leading-snug sm:text-[26px]">黄秋怡</p>
      <div className="mt-6 space-y-4 text-[16px] leading-relaxed sm:text-[17px]">
        <p>做过咖啡师，后来做数据标注和 AI 评测质检，正在转向 AI 产品。</p>
        <p>我在意的是把一个案例讲清楚：这件事给谁看，信息从哪里来，读完能判断什么。</p>
      </div>

      <div className="mt-12 border-t border-ink/20 pt-8">
        <p className="text-[13px] tracking-[0.08em] text-accent">01</p>
        <h2 className="mt-3 text-[28px] font-bold leading-none">咖闻</h2>
        <p className="mt-2 text-[14px] text-muted">个人项目</p>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed">
          把分散的咖啡资讯，整理成清晰的阅读。作品页上的标题、来源和时间，来自这个项目正在运行的列表，按接口原文保留。
        </p>
        <a
          className="mt-6 inline-block text-[15px] font-medium underline underline-offset-[6px] hover:opacity-60"
          href={kawenMeta.projectUrl}
        >
          打开咖闻
        </a>
      </div>

      <p className="mt-12 text-[15px]">
        <Link to="/contact" className="underline underline-offset-[6px] hover:opacity-60">
          联系
        </Link>
      </p>
    </main>
  )
}
