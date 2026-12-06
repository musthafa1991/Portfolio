import { motion } from 'motion/react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { TextReveal } from '../components/animations/TextReveal'
import { ButtonLink } from '../components/ui/ButtonLink'
import { profile } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Hero() {
  const reduce = usePrefersReducedMotion()

  return (
    <section id="home" className="section relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="shell relative pb-20 pt-28 lg:pb-24 lg:pt-32">
        <div className="max-w-xl">
          <motion.p
            className="text-[11px] uppercase tracking-[0.28em] text-sand-400"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {profile.location}
          </motion.p>
          <h1 className="mt-5 font-display text-[clamp(3.3rem,8vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.035em] text-sand-50">
            <TextReveal text={profile.name} />
          </h1>
          <p className="mt-5 font-display text-2xl text-sand-300 sm:text-3xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-100 sm:text-xl">{profile.statement}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-mist">{profile.introduction}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#projects">View My Projects</ButtonLink>
            <ButtonLink href={profile.resume} variant="secondary" download>
              Download Resume
            </ButtonLink>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-sand-100"
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-sand-100"
            >
              <FaLinkedin aria-hidden="true" />
              LinkedIn
            </a>
          </div>
          <p className="mt-8 max-w-sm text-xs uppercase tracking-[0.18em] text-mist">
            Scroll to travel through the field. Click a planet or the sun.
          </p>
        </div>
      </div>
    </section>
  )
}
