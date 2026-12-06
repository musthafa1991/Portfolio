import { useLenis } from 'lenis/react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function BackToTop() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setVisible((current) => {
      const next = value > 700
      return current === next ? current : next
    })
  })

  if (!visible) return null

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => {
        if (lenis && !reduce) {
          lenis.scrollTo(0, { offset: 0 })
          return
        }
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      }}
      className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink-900/90 text-sand-100 shadow-lift backdrop-blur"
    >
      <FiArrowUp aria-hidden="true" />
    </motion.button>
  )
}
