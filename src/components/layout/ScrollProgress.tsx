import { motion, useScroll, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 })
  const reduce = usePrefersReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-sand-400"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  )
}
