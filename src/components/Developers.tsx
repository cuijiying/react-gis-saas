import { Code2, Gauge, ShieldCheck } from 'lucide-react'
import { SectionHeading } from './Logo'
import { complianceBadges, sdkSnippet, scaleRows } from '../data/content'

export function Developers() {
  return (
    <section id="developers" className="bg-geo-void py-24">
      <div className="mx-auto max-w-[1345px] px-10">
        <SectionHeading title="为开发者打造" subtitle="简洁、一致、文档完善的 API，让你专注于构建应用，而非管理基础设施" />
        <div className="mt-[76px] grid gap-6 lg:grid-cols-3">
          <article className="relative overflow-hidden rounded-[18px] border border-geo-border bg-geo-surface p-8">
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(0,102,204,0.18),transparent_70%)]" />
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-geo-border bg-geo-card">
              <Code2 className="h-5 w-5 text-geo-glow" />
            </div>
            <h3 className="mt-6 text-[17px] font-semibold text-geo-text">极速接入</h3>
            <p className="mt-3 text-sm leading-[22.4px] text-geo-muted">
              一行代码初始化地图，五分钟内完成首个空间查询。完善的 TypeScript 类型定义与自动补全。
            </p>
            <pre className="mt-8 overflow-x-auto rounded-[11px] border border-geo-border bg-geo-void p-4 font-mono text-[11px] leading-[19.8px]">
              <code>
                <span className="text-[#C084FC]">import</span>
                <span className="text-geo-muted"> {'{ GeoSphere }'} </span>
                <span className="text-[#C084FC]">from</span>
                <span className="text-[#4ADE80]"> &apos;@geosphere/sdk&apos;</span>
                <span className="text-geo-muted">;</span>
                {'\n\n'}
                <span className="text-[#C084FC]">const</span>
                <span className="text-geo-muted"> map = </span>
                <span className="text-[#C084FC]">new</span>
                <span className="text-geo-glow"> GeoSphere</span>
                <span className="text-geo-muted">.</span>
                <span className="text-geo-cyan">Map</span>
                <span className="text-geo-muted">({'\n  '}container: </span>
                <span className="text-[#4ADE80]">&apos;#map&apos;</span>
                <span className="text-geo-muted">,{'\n  '}style: </span>
                <span className="text-[#4ADE80]">&apos;dark-v3&apos;</span>
                <span className="text-geo-muted">,{'\n  '}center: [</span>
                <span className="text-[#FB923C]">116.4</span>
                <span className="text-geo-muted">, </span>
                <span className="text-[#FB923C]">39.9</span>
                <span className="text-geo-muted">]{'\n'});</span>
              </code>
            </pre>
            <span className="sr-only">{sdkSnippet}</span>
          </article>

          <article className="relative overflow-hidden rounded-[18px] border border-geo-border bg-geo-surface p-8">
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(0,212,170,0.16),transparent_70%)]" />
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-geo-border bg-geo-card">
              <ShieldCheck className="h-5 w-5 text-geo-cyan" />
            </div>
            <h3 className="mt-6 text-[17px] font-semibold text-geo-text">企业级安全</h3>
            <p className="mt-3 text-sm leading-[22.4px] text-geo-muted">
              SOC 2 Type II 认证，端到端加密，细粒度访问控制。数据驻留选项覆盖全球 15 个区域。
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {complianceBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-geo-border bg-geo-card px-3 py-1.5 text-[11px] font-medium text-geo-muted"
                >
                  {badge}
                </span>
              ))}
            </div>
          </article>

          <article className="relative overflow-hidden rounded-[18px] border border-geo-border bg-geo-surface p-8">
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(0,180,216,0.16),transparent_70%)]" />
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-geo-border bg-geo-card">
              <Gauge className="h-5 w-5 text-geo-sky" />
            </div>
            <h3 className="mt-6 text-[17px] font-semibold text-geo-text">无限扩展</h3>
            <p className="mt-3 text-sm leading-[22.4px] text-geo-muted">
              自动弹性伸缩，从初创公司到财富 500 强，无需调整架构。按实际使用量付费。
            </p>
            <div className="mt-8 space-y-3">
              {scaleRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-[11px] border border-geo-border bg-geo-void px-4 py-3"
                >
                  <span className="text-sm text-geo-text">{row.label}</span>
                  <span className="text-xs text-geo-cyan">{row.status}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
