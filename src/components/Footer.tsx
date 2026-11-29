import { Logo } from './Logo'
import { footerColumns } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-geo-border bg-geo-surface">
      <div className="mx-auto max-w-[1345px] px-10 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="max-w-[237px]">
            <Logo size={32} nameSize={16} />
            <p className="mt-4 text-[13px] leading-[20.8px] text-geo-muted">
              下一代空间数据云平台，为企业提供无限地理空间智能。
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold tracking-[0.6px] text-geo-text">{column.title}</h3>
              <ul className="mt-[14px] space-y-[10px]">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#features" className="text-[13px] leading-[16.8px] text-geo-muted hover:text-geo-text">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-geo-border pt-8 text-xs text-geo-dim">
          <p>GeoSphere Technologies. 保留所有权利。</p>
          <div className="flex gap-6">
            <a href="#faq">隐私政策</a>
            <a href="#faq">服务条款</a>
            <a href="#faq">Cookie 设置</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
