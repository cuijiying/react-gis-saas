import type { ReactNode } from 'react'
import { Globe } from 'lucide-react'

export function Logo({ size = 36, nameSize = 17 }: { size?: number; nameSize?: number }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex items-center justify-center bg-geo-logo"
        style={{ width: size, height: size, borderRadius: size > 34 ? 11 : 8 }}
      >
        <Globe className="text-white" style={{ width: size / 2, height: size / 2 }} strokeWidth={2.2} />
      </span>
      <span className="font-semibold tracking-tight text-geo-text" style={{ fontSize: nameSize }}>
        GeoSphere
      </span>
    </div>
  )
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
}: {
  title: ReactNode
  subtitle?: ReactNode
  align?: 'center' | 'left'
}) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <h2 className="text-[40px] font-semibold leading-[44px] tracking-[-0.28px] text-geo-text">{title}</h2>
      {subtitle ? (
        <p className="mt-5 text-[17px] font-normal leading-[25.5px] text-geo-muted">{subtitle}</p>
      ) : null}
    </div>
  )
}
