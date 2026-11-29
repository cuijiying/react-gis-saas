import { bigStats } from '../data/content'

export function Stats() {
  return (
    <section className="border-y border-geo-border bg-geo-surface py-16">
      <div className="mx-auto grid max-w-[1345px] grid-cols-2 gap-10 px-10 md:grid-cols-4">
        {bigStats.map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-[40px] font-semibold leading-[52px] tracking-[-0.28px] text-geo-text">{item.value}</div>
            <div className="mt-2 text-sm text-geo-muted">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
