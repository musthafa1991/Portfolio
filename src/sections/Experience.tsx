import { motion } from 'motion/react'
import { FiArrowUpRight } from 'react-icons/fi'
import { Reveal } from '../components/animations/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { earlierRoles, roles } from '../data/experience'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Experience() {
  const reduce = usePrefersReducedMotion()

  return (
    <section id="experience" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Experience"
          title="Where the work happened."
          text="From the GUVI internship through Naberly and the CarePing platform."
        />
        <div className="relative mt-14">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" aria-hidden="true" />
          {!reduce ? (
            <motion.div
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-sand-400/80"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : null}
          <ol className="space-y-12">
            {roles.map((role, index) => (
              <li key={role.id} className="relative pl-10">
                <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-sand-400 bg-ink-950" />
                <Reveal delay={index * 0.05}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-sand-400">{role.period}</p>
                  <h3 className="mt-2 font-display text-3xl text-sand-50">{role.title}</h3>
                  {role.scope ? <p className="mt-1 text-sand-300">{role.scope}</p> : null}
                  <p className="mt-1 text-sm text-mist">{role.organization}</p>
                  <p className="mt-4 max-w-3xl leading-relaxed text-sand-100/90">{role.summary}</p>
                  <ul className="mt-4 max-w-3xl space-y-2">
                    {role.points.map((point) => (
                      <li key={point} className="text-sm leading-relaxed text-mist">
                        {point}
                      </li>
                    ))}
                  </ul>
                  {role.links?.length ? (
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-5">
                      {role.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-sm text-sand-300 hover:text-sand-100"
                        >
                          {link.label}
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                  {role.note ? <p className="mt-3 text-xs text-mist">{role.note}</p> : null}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-14 border-t border-white/10 pt-8">
          <h3 className="text-[11px] uppercase tracking-[0.22em] text-sand-400">Earlier work, outside software</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {earlierRoles.map((role) => (
              <li key={role.id} className="text-sm text-mist">
                <span className="block text-sand-50">
                  {role.title}, {role.organization}
                </span>
                {role.period}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
