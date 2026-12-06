import { motion } from 'motion/react'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { Reveal } from '../components/animations/Reveal'
import { FeaturedProject } from '../components/projects/FeaturedProject'
import { SectionHeading } from '../components/ui/SectionHeading'
import { featuredProjects, sideProjects } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Projects() {
  const reduce = usePrefersReducedMotion()

  return (
    <section id="projects" className="section border-t border-white/10 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected product work."
          text="CarePing and IntelliAgent are the products to read first. Personal applications with public links follow."
        />
        <div className="mt-6">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="mt-8 border-t border-white/10 pt-12">
          <h3 className="font-display text-3xl text-sand-50">More projects</h3>
          <p className="mt-3 max-w-2xl text-mist">Personal applications that already have a live link and a public repository.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {sideProjects.map((project) => (
              <Reveal key={project.slug}>
                <motion.article
                  className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.02]"
                  whileHover={reduce ? undefined : { y: -4 }}
                >
                  <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  </a>
                  <div className="p-5">
                    <h4 className="font-display text-2xl text-sand-50">{project.title}</h4>
                    <p className="mt-2 text-sm text-mist">{project.summary}</p>
                    <div className="mt-4 flex gap-4 text-sm">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-sand-300 hover:text-sand-100"
                      >
                        Live
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-sand-300 hover:text-sand-100"
                      >
                        <FiGithub aria-hidden="true" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
