type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
}: SectionHeadingProps) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <span
      className={`inline-flex rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] ${
        theme === 'dark'
          ? 'border border-brand-gold/30 bg-brand-gold/10 text-brand-gold'
          : 'border border-brand-gold/40 bg-brand-gold/10 text-brand-red'
      }`}
    >
      {eyebrow}
    </span>
    <h2
      className={`mt-4 font-display text-4xl uppercase tracking-[0.08em] sm:text-5xl ${
        theme === 'dark' ? 'text-white' : 'text-brand-black'
      }`}
    >
      {title}
    </h2>
    <p className={`mt-4 text-base leading-7 sm:text-lg ${theme === 'dark' ? 'text-stone-300' : 'text-stone-600'}`}>
      {description}
    </p>
  </div>
)
