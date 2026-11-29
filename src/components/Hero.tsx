import { ArrowRight } from 'lucide-react'
import { GlobeCanvas } from './GlobeCanvas'
import { heroStats, liveMetrics } from '../data/content'

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-[72px]">
      <div className="noise-overlay pointer-events-none absolute inset-0 z-0 opacity-[0.03]" />
      <div className="geo-grid pointer-events-none absolute inset-0 z-[1] opacity-50" />
      <div className="pointer-events-none absolute left-[25%] top-[232px] z-[2] h-[600px] w-[600px] rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,102,204,0.16),rgba(0,102,204,0.04)_56%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-[40%] top-[196px] z-[3] h-[500px] w-[500px] rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,212,170,0.14),rgba(0,212,170,0.04)_56%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[499px] z-[4] h-0.5 bg-geo-scan" />

      <div className="relative z-[5] mx-auto flex min-h-[856px] max-w-[1345px] items-center px-10 py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <div className="max-w-[600px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-geo-border bg-geo-card px-4 py-[9px]">
              <span className="h-2 w-2 rounded-full bg-geo-cyan" />
              <span className="font-mono text-xs tracking-[0.3px] text-geo-muted">
                v3.2 现已发布 — 实时三维引擎
              </span>
            </div>
            <h1 className="mt-8 text-[56px] font-semibold leading-[60px] tracking-[-0.28px]">
              <span className="block text-geo-text">让空间数据</span>
              <span className="text-geo-title">驱动每一个决策</span>
            </h1>
            <p className="mt-10 max-w-[560px] text-[21px] font-light leading-[31.5px] text-geo-muted">
              GeoSphere 是面向企业的下一代地理空间云平台。毫秒级地图渲染、PB 级空间分析、全栈 API — 为智慧城市、物流、农业与金融提供无限可能。
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href="#cta"
                className="inline-flex h-[55px] items-center gap-2 rounded-full bg-geo-blue px-7 text-[17px] font-medium text-white shadow-geo-blue"
              >
                免费试用 14 天
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#studio"
                className="inline-flex h-[55px] items-center rounded-full border border-geo-blue/40 px-7 text-[17px] font-medium text-geo-blue"
              >
                查看演示
              </a>
            </div>
            <div className="mt-14 flex items-center gap-8">
              {heroStats.map((item, index) => (
                <div key={item.label} className="flex items-center gap-8">
                  {index > 0 ? <span className="h-10 w-px bg-geo-border" /> : null}
                  <div>
                    <div className="text-[28px] font-semibold leading-[37px] tracking-[-0.28px] text-geo-text">
                      {item.value}
                    </div>
                    <div className="mt-2 text-xs leading-4 text-geo-dim">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] w-full">
            <GlobeCanvas />
            <div className="absolute inset-x-4 bottom-4 rounded-[18px] border border-geo-border bg-geo-card/80 p-[17px] backdrop-blur-[24px]">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs text-geo-muted">实时数据流</span>
                <span className="flex items-center gap-3 text-xs text-geo-cyan">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-geo-cyan" />
                  LIVE
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {liveMetrics.map((item) => (
                  <div key={item.label} className="rounded-[11px] bg-geo-void/50 px-3 py-3">
                    <div className="text-[10px] leading-[13px] text-geo-dim">{item.label}</div>
                    <div className="mt-1.5 text-base font-semibold text-geo-text">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
