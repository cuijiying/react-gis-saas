export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-geo-void py-24">
      <div className="geo-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,102,204,0.18),transparent_70%)]" />
      <div className="relative mx-auto max-w-[720px] px-6 text-center">
        <h2 className="text-[48px] font-semibold leading-[53px] tracking-[-0.28px]">
          <span className="block text-geo-text">准备好探索空间数据的</span>
          <span className="text-geo-title">无限可能了吗？</span>
        </h2>
        <p className="mt-8 text-[17px] leading-[25.5px] text-geo-muted">
          加入 500+ 企业的行列，用 GeoSphere 构建下一代位置智能应用。
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#pricing"
            className="inline-flex h-[55px] items-center rounded-full bg-geo-blue px-8 text-[17px] font-medium text-white shadow-geo-cta"
          >
            免费开始 14 天试用
          </a>
          <a
            href="#studio"
            className="inline-flex h-[55px] items-center rounded-full border border-geo-blue/40 px-8 text-[17px] font-medium text-geo-blue"
          >
            预约产品演示
          </a>
        </div>
        <p className="mt-6 text-sm text-geo-dim">无需信用卡 · 随时取消 · 完整功能体验</p>
      </div>
    </section>
  )
}
