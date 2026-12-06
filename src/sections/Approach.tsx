import { Reveal } from '../components/animations/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { approach } from '../data/approach'

export function Approach() {
  return (
    <section id="approach" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Approach"
          title="What I build."
          text="The work usually crosses the interface, the service, and the database. On a larger product, I also define the system and which parts I build myself."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {approach.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.04}>
                <article className="h-full rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:border-sand-400/35">
                  <h3 className="font-display text-2xl text-sand-50">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{item.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
