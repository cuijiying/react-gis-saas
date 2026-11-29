import { useState } from 'react'
import { CircleCheck } from 'lucide-react'
import { HeatmapCanvas } from './HeatmapCanvas'
import { studioHighlights, studioTabs } from '../data/content'

const TONE = {
  blue: { wrap: 'bg-geo-blue/20', icon: 'text-geo-glow' },
  cyan: { wrap: 'bg-geo-cyan/20', icon: 'text-geo-cyan' },
  sky: { wrap: 'bg-geo-sky/20', icon: 'text-geo-sky' },
}

const ICONS = [CircleCheck, CircleCheck, CircleCheck]

export function Studio() {
  const [tab, setTab] = useState<(typeof studioTabs)[number]>('热力图')

  return (
    <section id="studio" className="bg-geo-surface py-24">
      <div className="mx-auto grid max-w-[1345px] items-center gap-16 px-10 lg:grid-cols-2">
        <div>
          <h2 className="text-[40px] font-semibold leading-[44px] tracking-[-0.28px] text-geo-text">
            实时空间分析
            <br />
            触手可及
          </h2>
          <p className="mt-5 text-[17px] leading-[25.5px] text-geo-muted">
            在浏览器中直接执行复杂的空间查询与可视化分析，无需部署任何基础设施。
          </p>
          <div className="mt-8 space-y-4">
            {studioHighlights.map((item, index) => {
              const Icon = ICONS[index]
              const tone = TONE[item.tone]
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-[11px] border border-geo-border bg-geo-void/50 px-[17px] py-[19px]"
                >
                  <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${tone.wrap}`}>
                    <Icon className={`h-3.5 w-3.5 ${tone.icon}`} />
                  </span>
                  <div>
                    <div className="text-sm font-semibold leading-[21px] text-geo-text">{item.title}</div>
                    <div className="mt-1 text-[13px] leading-[19.5px] text-geo-muted">{item.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <a
            href="#cta"
            className="mt-10 inline-flex h-[43px] items-center rounded-full bg-geo-blue px-6 text-sm font-medium text-white"
          >
            体验交互演示
          </a>
        </div>

        <div className="overflow-hidden rounded-[18px] border border-geo-border bg-geo-void">
          <div className="flex h-[43px] items-center gap-4 border-b border-geo-border bg-geo-card px-4">
            <div className="flex gap-[6px]">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </div>
            <span className="font-mono text-xs text-geo-dim">GeoSphere Studio</span>
          </div>
          <div className="p-[17px]">
            <div className="mb-4 flex flex-wrap gap-2">
              {studioTabs.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={`h-[36px] rounded-full px-3 text-xs font-medium ${
                    tab === item
                      ? 'border border-geo-blue/40 bg-geo-blue/20 text-geo-blue'
                      : 'text-geo-muted'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="h-[320px] overflow-hidden rounded-[11px] bg-geo-card">
              <HeatmapCanvas />
            </div>
            <div className="mt-4 rounded-[11px] border border-geo-border bg-geo-card px-3 py-3 font-mono">
              <div className="flex gap-2 text-xs leading-3 text-geo-muted">
                <span className="text-geo-cyan">$</span>
                <span>SELECT * FROM parcels WHERE ST_Within(geom, ST_GeomFromText(&apos;POLYGON(...)&apos;)))</span>
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-geo-dim">
                <span>执行时间: 0.047s</span>
                <span>返回 12,847 条记录</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
