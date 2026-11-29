import { brands } from '../data/content'

export function TrustedBy() {
  return (
    <section className="border-y border-geo-border bg-geo-surface py-16">
      <p className="text-center text-xs font-medium tracking-[1.44px] text-geo-dim">被全球领先企业信赖</p>
      <div className="mx-auto mt-10 flex max-w-[1345px] flex-wrap items-center justify-center gap-x-16 gap-y-6 px-10 opacity-40">
        {brands.map((name) => (
          <span key={name} className="text-xl font-bold tracking-[-0.5px] text-geo-muted">
            {name}
          </span>
        ))}
      </div>
    </section>
  )
}
