import { pageFrame, pageTitle } from '../components/Layout'

const github = 'https://github.com/1805069919-cmd'

export default function Contact() {
  return (
    <main className={`${pageFrame} max-w-3xl`}>
      <h1 className={pageTitle}>联系</h1>
      <p className="mt-8 max-w-xl text-[16px] font-normal leading-[1.9] tracking-[0.03em]">
        这份作品集用来看 AI 产品相关的机会。想从代码或项目继续聊，可以先到 GitHub。
      </p>

      <a href={github} className="mt-12 block max-w-xl border-t border-ink/20 py-6 hover:opacity-70">
        <div className="text-[13px] tracking-[0.08em] text-accent">01</div>
        <div className="mt-3 text-[22px] font-normal leading-none tracking-[0.06em]">GitHub</div>
        <div className="mt-3 text-[15px] underline underline-offset-4">{github}</div>
      </a>
      <div className="max-w-xl border-t border-ink/20" />

      <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted">邮箱还没确认，先不放在这里。</p>
    </main>
  )
}
