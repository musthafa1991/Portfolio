export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <header className="max-w-2xl">
      <p className="text-[11px] uppercase tracking-[0.28em] text-sand-400">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-sand-50 sm:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-lg leading-relaxed text-mist">{text}</p> : null}
    </header>
  )
}
