interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  center?: boolean
  dark?: boolean
}

export function SectionHeader({ eyebrow, title, titleHighlight, subtitle, center = true, dark = false }: SectionHeaderProps) {
  return (
    <div className={`mb-8 md:mb-12 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className="text-[#FF8A00] font-semibold text-sm uppercase tracking-widest mb-3">{eyebrow}</p>
      )}
      <h2 className={`text-2xl md:text-4xl font-bold leading-tight ${dark ? 'text-white' : 'text-[#0D1B2A]'}`}>
        {title}{' '}
        {titleHighlight && <span className="text-[#FF8A00]">{titleHighlight}</span>}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${dark ? 'text-gray-400' : 'text-[#6B7280]'}`}>{subtitle}</p>
      )}
    </div>
  )
}
