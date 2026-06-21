interface SectionHeadingProps {
  label?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionHeading({ label, title, subtitle, centered = false, light = false }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      {label && (
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#168BD2] mb-3">
          {label}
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
