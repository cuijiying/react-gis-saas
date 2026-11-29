import { Check, X } from 'lucide-react'
import { SectionHeading } from './Logo'
import { plans } from '../data/content'

export function Pricing() {
  return (
    <section id="pricing" className="bg-geo-void py-24">
      <div className="mx-auto max-w-[1100px] px-10">
        <SectionHeading title="简单透明的定价" subtitle="按量付费，无隐藏费用。随时升级或降级。" />
        <div className="mt-[54px] grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative rounded-[18px] p-8 ${
                plan.featured
                  ? 'border-[1.6px] border-geo-blue/30 bg-geo-pro'
                  : 'border border-geo-border bg-geo-surface'
              }`}
            >
              {plan.featured ? (
                <span className="absolute left-1/2 top-[-10px] -translate-x-1/2 rounded-full bg-geo-popular px-4 py-1 text-[11px] font-semibold text-white">
                  最受欢迎
                </span>
              ) : null}
              <h3 className="text-[17px] font-semibold text-geo-text">{plan.name}</h3>
              <p className="mt-2 text-sm text-geo-muted">{plan.desc}</p>
              <div className="mt-8 flex items-end gap-2">
                <span className="text-[40px] font-semibold leading-[52px] tracking-[-0.28px] text-geo-text">
                  {plan.price}
                </span>
                {plan.period ? <span className="mb-3 text-sm text-geo-muted">{plan.period}</span> : null}
              </div>
              <ul className="mt-8 space-y-[12px]">
                {plan.features.map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-sm">
                    {item.included ? (
                      <Check className="h-4 w-4 shrink-0 text-geo-cyan" />
                    ) : (
                      <X className="h-4 w-4 shrink-0 text-geo-dim" />
                    )}
                    <span className={item.included ? 'text-geo-muted' : 'text-geo-dim'}>{item.text}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-10 flex h-[45px] items-center justify-center rounded-full text-sm font-medium ${
                  plan.featured
                    ? 'bg-geo-blue text-white shadow-geo-blue'
                    : 'border border-geo-border bg-geo-card text-geo-text'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
