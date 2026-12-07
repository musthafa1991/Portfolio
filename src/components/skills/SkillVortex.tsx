import { useLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FiX } from 'react-icons/fi'
import { skillBodies, skillCategories, skillNotes, type SkillBodyId, type SkillIcon, type SkillItem } from '../../data/skills'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function isSkillBody(value: string): value is SkillBodyId {
  return skillBodies.some((body) => body.id === value)
}

function isSkillIcon(value: string): value is SkillIcon {
  return value in skillNotes
}

interface FocusDetail {
  categoryId: string
  icon: string
}

const travelLights = Array.from({ length: 42 }, (_, index) => {
  const angle = (index / 42) * Math.PI * 2
  return { index, x: Math.cos(angle) * 560, y: Math.sin(angle) * 560 }
})

export function SkillVortex() {
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [phase, setPhase] = useState<'travel' | 'system'>('travel')
  const [skill, setSkill] = useState<SkillItem | null>(null)
  const [wide, setWide] = useState(false)
  const reduce = usePrefersReducedMotion()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  lenisRef.current = lenis
  const titleId = useId()
  const category = skillCategories.find((item) => item.id === categoryId)
  const pendingSkill = useRef<SkillIcon | null>(null)
  const skillRef = useRef(skill)
  skillRef.current = skill

  useEffect(() => {
    const media = window.matchMedia('(min-width: 640px)')
    const apply = () => setWide(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    const openCategory = (id: string, icon: SkillIcon | null) => {
      const next = skillCategories.find((item) => item.id === id)
      if (!next) return
      pendingSkill.current = icon
      setSkill(null)
      setPhase(reduce ? 'system' : 'travel')
      setCategoryId(id)
      if (icon && reduce) {
        setSkill(next.items.find((item) => item.icon === icon) ?? null)
      }
    }
    const onBody = (event: Event) => {
      const id = (event as CustomEvent<string>).detail
      if (!isSkillBody(id)) return
      const body = skillBodies.find((item) => item.id === id)
      if (body) openCategory(body.categoryId, null)
    }
    const onFocus = (event: Event) => {
      const detail = (event as CustomEvent<FocusDetail>).detail
      if (!detail || !isSkillIcon(detail.icon)) return
      openCategory(detail.categoryId, detail.icon)
    }
    window.addEventListener('open-skill-body', onBody)
    window.addEventListener('open-skill-focus', onFocus)
    return () => {
      window.removeEventListener('open-skill-body', onBody)
      window.removeEventListener('open-skill-focus', onFocus)
    }
  }, [reduce])

  useEffect(() => {
    if (!categoryId) {
      window.dispatchEvent(new Event('close-skill-body'))
      return
    }
    lenisRef.current?.stop()
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (skillRef.current) {
        setSkill(null)
        return
      }
      setCategoryId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenisRef.current?.start()
    }
  }, [categoryId])

  useEffect(() => {
    if (!categoryId || reduce || phase !== 'travel') return
    const timer = window.setTimeout(() => {
      setPhase('system')
      const icon = pendingSkill.current
      pendingSkill.current = null
      if (!icon) return
      const next = skillCategories.find((item) => item.id === categoryId)
      setSkill(next?.items.find((item) => item.icon === icon) ?? null)
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [categoryId, phase, reduce])

  const close = () => setCategoryId(null)

  const rings = category
    ? category.items.length > 4
      ? [category.items.slice(0, Math.ceil(category.items.length / 2)), category.items.slice(Math.ceil(category.items.length / 2))]
      : [category.items]
    : []
  const radii = wide ? [128, 196] : [84, 132]
  const durations = [28, 42]

  return createPortal(
    <AnimatePresence>
      {category ? (
        <motion.div
          data-skill-gate=""
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[80] overflow-hidden bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-sand-50" aria-label="Close" onClick={close}>
            <FiX aria-hidden="true" />
          </button>
          <AnimatePresence>
            {phase === 'travel' && !reduce ? (
              <motion.div key="travel" className="absolute inset-0" exit={{ opacity: 0 }} aria-hidden="true">
                {travelLights.map((light) => (
                  <motion.span
                    key={light.index}
                    className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-sand-100"
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.2 }}
                    animate={{ x: light.x, y: light.y, opacity: [0, 1, 0], scale: [0.2, 1.6, 0.3] }}
                    transition={{ duration: 1.05, delay: (light.index % 7) * 0.025, ease: [0.45, 0, 1, 1] }}
                  />
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
          {phase === 'system' ? (
            <motion.div
              key="system"
              className="absolute inset-0 grid place-items-center"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <div className="relative h-[18rem] w-[18rem] sm:h-[28rem] sm:w-[28rem]">
                {rings.map((ring, ringIndex) => (
                  <div key={ringIndex} className="absolute left-1/2 top-1/2 h-0 w-0" style={reduce ? undefined : { animation: `orbit ${durations[ringIndex]}s linear infinite`, transformOrigin: '0 0' }}>
                    {ring.map((item, index) => {
                      const angle = (360 / ring.length) * index
                      return (
                        <button
                          key={item.icon}
                          type="button"
                          onClick={() => setSkill(item)}
                        className="absolute left-0 top-0"
                        style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radii[ringIndex]}px) rotate(-${angle}deg)` }}
                      >
                        <span
                          className="block whitespace-nowrap rounded-full border border-white/20 bg-ink-950/85 px-3 py-1.5 text-xs text-sand-50 shadow-lift hover:border-sand-300 hover:text-sand-100"
                          style={reduce ? undefined : { animation: `orbit-reverse ${durations[ringIndex]}s linear infinite` }}
                        >
                            {item.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                ))}
                <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle,#fff6e4,#e7c7a4_46%,#8a5a32_78%)] text-center shadow-[0_0_48px_rgba(231,199,164,0.45)] sm:h-28 sm:w-28">
                  <span id={titleId} className="px-2 font-display text-sm leading-tight text-ink-950 sm:text-base">
                    {category.title.replace(' Development', '').replace(' and Development Technologies', '')}
                  </span>
                </div>
              </div>
              <AnimatePresence>
                {skill ? (
                  <div key={skill.icon} className="absolute inset-0 z-10">
                    <button
                      type="button"
                      aria-label="Close skill"
                      className="absolute inset-0 cursor-default"
                      onClick={() => setSkill(null)}
                    />
                    <motion.article
                      key={skill.icon}
                      className="absolute inset-x-5 bottom-6 z-20 mx-auto max-w-lg rounded-[1.5rem] border border-white/15 bg-ink-950/95 p-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                      initial={reduce ? false : { opacity: 0, scale: 0.72, y: 24 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-sand-400">{category.title}</p>
                        <button
                          type="button"
                          onClick={() => setSkill(null)}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-sand-50"
                          aria-label="Close"
                        >
                          <FiX aria-hidden="true" />
                        </button>
                      </div>
                      <h2 className="mt-2 font-display text-3xl text-sand-50">{skill.name}</h2>
                      <p className="mt-4 text-base leading-relaxed text-sand-100">{skillNotes[skill.icon]}</p>
                      <button type="button" onClick={() => setSkill(null)} className="mt-5 text-sm font-semibold text-sand-300 hover:text-sand-100">
                        Back to the orbit
                      </button>
                    </motion.article>
                  </div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
