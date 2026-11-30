import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { name: '作品', path: '/' },
  { name: '关于', path: '/about' },
  { name: '联系', path: '/contact' },
]

const titles: Record<string, string> = {
  '/': '咖闻｜秋怡',
  '/about': '关于｜秋怡',
  '/contact': '联系｜秋怡',
}

export const pageFrame = 'px-5 py-8 sm:px-8 lg:px-14 lg:py-12'
export const pageTitle = 'text-[36px] font-normal leading-none tracking-[0.16em] sm:text-[44px]'
export const nameStyle = 'text-[30px] font-normal leading-none tracking-[0.12em]'

function navClass(active: boolean) {
  return active
    ? 'font-normal underline decoration-accent decoration-2 underline-offset-[7px]'
    : 'font-normal hover:opacity-60'
}

function isActive(path: string, current: string) {
  if (path === '/') return current === '/' || current.startsWith('/read')
  return current === path
}

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (titles[location.pathname]) {
      document.title = titles[location.pathname]
    }
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="pointer-events-none fixed inset-y-0 left-0 z-50 w-[9px] bg-accent" aria-hidden="true" />

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-ink/10 bg-paper px-5 py-4 lg:hidden">
        <Link to="/" className={nameStyle}>
          秋怡
        </Link>
        <button
          type="button"
          className="text-[14px] font-normal tracking-[0.12em]"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? '关闭' : '菜单'}
        </button>
      </header>

      {open && (
        <div id="mobile-nav" className="border-b border-ink/10 bg-paper px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4 text-[14px] tracking-[0.12em]">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className={navClass(isActive(item.path, location.pathname))}>
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="my-5 h-px bg-ink/20" />
          <Link to="/" className="block">
            <div className="text-[15px] font-normal leading-none tracking-[0.1em]">01 咖闻</div>
            <div className="mt-2 text-sm text-muted">个人项目</div>
          </Link>
        </div>
      )}

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col bg-paper px-8 pb-8 pt-10 text-ink lg:flex">
        <div>
          <Link to="/" className={`block ${nameStyle}`}>
            秋怡
          </Link>
          <p className="mt-4 text-[11px] font-normal uppercase leading-none tracking-[0.16em] text-muted">
            AI PRODUCT PORTFOLIO
          </p>
          <p className="mt-2 text-[13px] leading-none text-muted">AI 产品作品集</p>
        </div>

        <nav className="mt-14 flex items-center gap-6 text-[14px] tracking-[0.12em]">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={navClass(isActive(item.path, location.pathname))}>
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="mt-4 h-px w-full bg-ink" />

        <Link to="/" className="mt-8 block">
          <div className="text-[15px] font-normal leading-none tracking-[0.1em]">01 咖闻</div>
          <div className="mt-2 text-[13px] leading-none text-muted">个人项目</div>
        </Link>

        <p className="mt-auto text-[12px] leading-none">黄秋怡</p>
      </aside>

      <div className="lg:pl-[260px]">
        {children}
        <p className="px-5 pb-10 text-[13px] font-normal leading-relaxed tracking-[0.03em] text-muted sm:px-8 lg:px-14">
          <a className="underline underline-offset-4 hover:opacity-60" href="https://hyperos.mi.com/font/">
            本站使用 MiSans 字体
          </a>
        </p>
      </div>
    </div>
  )
}
