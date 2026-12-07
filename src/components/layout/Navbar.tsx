import { useLenis } from 'lenis/react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigation, sectionIds } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(sectionIds)
  const lenis = useLenis()
  const reduce = usePrefersReducedMotion()

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled((current) => {
      const next = value > 12
      return current === next ? current : next
    })
  })

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [lenis, open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950 transition-colors duration-300 lg:bg-transparent ${
        scrolled || open ? 'lg:border-white/10 lg:bg-ink-950/90 lg:backdrop-blur-md' : 'lg:border-transparent'
      }`}
    >
      <nav className="shell flex h-[4.5rem] items-center justify-between" aria-label="Primary">
        <a href="#home" className="flex items-center gap-3 text-sand-50">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-sand-400/40 font-display text-sand-300">
            M
          </span>
          <span className="max-w-[9.5rem] truncate text-sm font-medium tracking-wide sm:max-w-none">
            Mohamed Musthafa
          </span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
                className={`text-[12px] uppercase tracking-[0.16em] transition-colors ${
                  active === item.id ? 'text-sand-300' : 'text-mist hover:text-sand-50'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-sand-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[55] overflow-y-auto bg-ink-900 px-6 py-6 lg:hidden"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-sand-400">Menu</p>
            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      setOpen(false)
                      lenis?.start()
                      const target = document.getElementById(item.id)
                      if (target && lenis) {
                        lenis.scrollTo(target, { force: true })
                      } else {
                        target?.scrollIntoView()
                      }
                    }}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`block py-4 font-display text-[2rem] leading-none ${
                      active === item.id ? 'text-sand-300' : 'text-sand-50'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
