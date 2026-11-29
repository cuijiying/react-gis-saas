import { useEffect, useState } from 'react'
import { Logo } from './Logo'
import { navLinks } from '../data/content'

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[72px] ${
        scrolled ? 'border-b border-geo-border bg-geo-void/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1345px] items-center justify-between px-10">
        <div className="flex items-center gap-10">
          <a href="#top" aria-label="GeoSphere 首页">
            <Logo />
          </a>
          <nav className="hidden items-center gap-[32px] md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium leading-[21px] text-geo-muted transition-colors hover:text-geo-text"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <a href="#pricing" className="text-sm font-medium text-geo-muted hover:text-geo-text">
            登录
          </a>
          <a
            href="#cta"
            className="inline-flex h-[41px] items-center rounded-full bg-geo-blue px-5 text-sm font-medium text-white"
          >
            免费开始
          </a>
        </div>
      </div>
    </header>
  )
}
