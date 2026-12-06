import { motion } from 'motion/react'
import { FiArrowUpRight } from 'react-icons/fi'
import type { Project } from '../../data/projects'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function SurfaceMap({ surfaces }: { surfaces: string[] }) {
  return (
    <div className="flex h-full min-h-[280px] flex-col justify-between rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_20%_15%,rgba(196,164,132,0.18),transparent_46%),linear-gradient(165deg,#171b22,#0c0e13)] p-6">
      <p className="text-[11px] uppercase tracking-[0.22em] text-sand-300">Platform structure</p>
      <ul className="mt-8 space-y-3">
        {surfaces.map((surface) => (
          <li
            key={surface}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <span>{surface}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs leading-relaxed text-mist">A map of the product surfaces. Not a screenshot.</p>
    </div>
  )
}

export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reduce = usePrefersReducedMotion()
  const reversed = index % 2 === 1

  return (
    <motion.article
      className="grid items-start gap-8 border-t border-white/10 py-14 lg:grid-cols-2 lg:gap-14"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.35 }}
    >
      <div className={reversed ? 'lg:order-2' : undefined}>
        {project.surfaces ? <SurfaceMap surfaces={project.surfaces} /> : null}
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-sand-400">{project.eyebrow}</p>
        <h3 className="mt-3 font-display text-3xl text-sand-50 sm:text-4xl">{project.title}</h3>
        <p className="mt-5 leading-relaxed text-sand-100/90">{project.summary}</p>
        <p className="mt-4 border-l border-sand-400/60 pl-4 text-sm leading-relaxed text-mist">{project.problem}</p>
        <h4 className="mt-8 text-[11px] uppercase tracking-[0.2em] text-sand-400">Features</h4>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="text-sm text-sand-100">
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6">
          {project.work.map((group) => (
            <div key={group.title}>
              <h4 className="text-[11px] uppercase tracking-[0.2em] text-sand-400">{group.title}</h4>
              <ul className="mt-3 space-y-2">
                {group.points.map((point) => (
                  <li key={point} className="text-sm leading-relaxed text-sand-100/90">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist">
              {item}
            </li>
          ))}
        </ul>
        {project.stackNote ? <p className="mt-3 text-xs text-mist">{project.stackNote}</p> : null}
        {project.links.length ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm text-sand-300 hover:text-sand-100"
              >
                {link.label}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
        {project.footnote ? <p className="mt-4 text-xs leading-relaxed text-mist">{project.footnote}</p> : null}
      </div>
    </motion.article>
  )
}
