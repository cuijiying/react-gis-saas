import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/content'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-geo-surface py-24">
      <h2 className="text-center text-[40px] font-semibold leading-[44px] tracking-[-0.28px] text-geo-text">
        常见问题
      </h2>
      <div className="mx-auto mt-16 max-w-[720px] space-y-4 px-6">
        {faqs.map((item, index) => {
          const expanded = open === index
          return (
            <div key={item.q} className="overflow-hidden rounded-[18px] border border-geo-border bg-geo-void">
              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-6 text-left"
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span className="text-base font-medium text-geo-text">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-geo-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
              {expanded ? <p className="px-6 pb-6 text-sm leading-6 text-geo-muted">{item.a}</p> : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
