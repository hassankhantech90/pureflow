interface SectionHeadingProps {
  label?: string
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({ label, eyebrow, title, subtitle, centered = false, align, light = false, className = '' }: SectionHeadingProps) {
  const isCentered = centered || align === 'center'
  return (
    <div className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : ''} ${className}`}>
      {(eyebrow || label) && (
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#168BD2] mb-3">
          {eyebrow || label}
        </span>
      )}
      <h2 className={`text-3xl font-bold leading-tight mb-4 ${light ? 'text-white' : 'text-[#0B2942]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base leading-relaxed ${light ? 'text-blue-100' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
