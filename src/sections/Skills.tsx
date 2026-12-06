import { Reveal } from '../components/animations/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SkillMark } from '../components/ui/SkillMark'
import { skillCategories } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I use in product work."
          text="Grouped by the kind of work, with no proficiency scores. Each item is part of work I have actually done."
        />
        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Skill categories">
          {skillCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-mist transition-colors hover:border-sand-400/50 hover:text-sand-100"
            >
              {category.title}
            </a>
          ))}
        </nav>
        <div className="mt-12 space-y-12">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04}>
              <article id={category.id} className="scroll-mt-28 border-t border-white/10 pt-8">
                <div className="max-w-xl">
                  <h3 className="font-display text-2xl text-sand-50">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{category.summary}</p>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sand-50 transition duration-300 hover:-translate-y-0.5 hover:border-sand-400/40">
                        <span className="text-sand-300">
                          <SkillMark icon={item.icon} />
                        </span>
                        <span className="text-sm">{item.name}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
