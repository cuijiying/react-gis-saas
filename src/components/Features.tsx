import { ArrowRight, Box, Code2, Database, Map } from 'lucide-react'
import { SectionHeading } from './Logo'
import { features } from '../data/content'

const ICONS = {
  map: Map,
  box: Box,
  database: Database,
  code: Code2,
}

export function Features() {
  return (
    <section id="features" className="bg-geo-void py-24">
      <div className="mx-auto max-w-[1345px] px-10">
        <SectionHeading
          title="核心能力"
          subtitle={
            <>
              从底层地图引擎到上层空间智能，GeoSphere 提供端到端的地理空间基础
              <br />
              设施
            </>
          }
        />
        <div className="mt-[76px] grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item) => {
            const Icon = ICONS[item.icon]
            return (
              <article
                key={item.title}
                className="rounded-[18px] border border-geo-border bg-geo-surface p-8 transition-colors hover:border-geo-blue/40"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-[11px] ${item.iconWrap}`}>
                  <Icon className={`h-5 w-5 ${item.iconClass}`} />
                </div>
                <h3 className="mt-7 text-[17px] font-semibold leading-[25.5px] text-geo-text">{item.title}</h3>
                <p className="mt-3 min-h-[66px] text-sm leading-[22.4px] text-geo-muted">{item.desc}</p>
                <a href="#studio" className="mt-8 inline-flex items-center gap-1 text-sm text-geo-blue">
                  了解更多
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
