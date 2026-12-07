import { useEffect, useState } from 'react'
import { skillBodies } from '../../data/skills'

const orbits = [
  { id: 'ember', size: 'h-24 w-24', spin: 'animate-[spin_18s_linear_infinite]', planet: 'h-3 w-3 bg-[#e4d2b0]' },
  { id: 'tide', size: 'h-40 w-40', spin: 'animate-[spin_28s_linear_infinite]', planet: 'h-3.5 w-3.5 bg-[#6f9eae]' },
  { id: 'dune', size: 'h-56 w-56 sm:h-64 sm:w-64', spin: 'animate-[spin_40s_linear_infinite]', planet: 'h-3 w-3 bg-[#c47b62]' },
  { id: 'halo', size: 'h-72 w-72 sm:h-[22rem] sm:w-[22rem]', spin: 'animate-[spin_56s_linear_infinite]', planet: 'h-4 w-4 bg-[#c9a27a]' },
] as const

function openSkill(id: string) {
  window.dispatchEvent(new CustomEvent('open-skill-body', { detail: id }))
}

function labelFor(id: string) {
  return skillBodies.find((body) => body.id === id)?.label ?? id
}

export function HeroFallback() {
  const [fast, setFast] = useState(false)

  useEffect(() => {
    const onSpin = (event: Event) => setFast(Boolean((event as CustomEvent<boolean>).detail))
    window.addEventListener('skill-orbit', onSpin)
    return () => window.removeEventListener('skill-orbit', onSpin)
  }, [])

  return (
    <div className="relative grid h-full min-h-[320px] w-full place-items-center">
      <span className="absolute left-[18%] top-[22%] h-1 w-1 rounded-full bg-sand-100/70" />
      <span className="absolute right-[16%] top-[30%] h-1 w-1 rounded-full bg-sand-100/50" />
      <span className="absolute bottom-[24%] left-[28%] h-1 w-1 rounded-full bg-sand-100/60" />
      <span className="absolute bottom-[18%] right-[24%] h-1.5 w-1.5 rounded-full bg-sand-300/40" />
      {orbits.map((orbit) => (
        <div key={orbit.id} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className={`rounded-full border border-white/15 ${orbit.size}`} />
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${orbit.size} motion-reduce:animate-none ${fast ? '' : orbit.spin}`}
            style={fast ? { animation: 'orbit 4s linear infinite' } : undefined}
          >
            <button
              type="button"
              aria-label={labelFor(orbit.id)}
              onClick={() => openSkill(orbit.id)}
              className={`pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2 rounded-full ${orbit.planet}`}
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        aria-label={labelFor('sun')}
        onClick={() => openSkill('sun')}
        className="pointer-events-auto relative h-7 w-7 rounded-full bg-[radial-gradient(circle,#fff6e4,#e7c7a4_42%,#8a5a32_78%)] shadow-[0_0_36px_rgba(231,199,164,0.55)] sm:h-9 sm:w-9"
      />
    </div>
  )
}
