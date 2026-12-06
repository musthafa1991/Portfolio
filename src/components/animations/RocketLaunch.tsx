import { motion } from 'motion/react'

const sparks = [0, 45, 90, 135, 180, 225, 270, 315]

export function RocketLaunch({ x, y }: { x: number; y: number }) {
  const rise = Math.min(y + 120, window.innerHeight * 0.86)

  return (
    <div className="pointer-events-none fixed inset-0 z-[75] overflow-hidden" aria-hidden="true">
      {sparks.map((angle) => {
        const radians = (angle * Math.PI) / 180
        return (
          <motion.span
            key={angle}
            className="absolute h-1.5 w-1.5 rounded-full bg-sand-100"
            style={{ left: x, top: y }}
            initial={{ opacity: 1, x: 0, y: 0 }}
            animate={{
              x: Math.cos(radians) * 42,
              y: Math.sin(radians) * 42,
              opacity: 0,
            }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        )
      })}
      <motion.div
        className="absolute h-px w-28 origin-left bg-gradient-to-r from-transparent via-sand-200 to-white"
        style={{ left: x, top: y }}
        initial={{ rotate: -62, scaleX: 0.2, opacity: 0.95 }}
        animate={{ x: 90, y: -rise, scaleX: 1.5, opacity: 0 }}
        transition={{ duration: 1.25, ease: [0.16, 0.72, 0.28, 1] }}
      />
      <motion.div
        className="absolute"
        style={{ left: x, top: y }}
        initial={{ x: '-50%', y: '-40%', rotate: -58, opacity: 1 }}
        animate={{ x: 70, y: -rise, opacity: [1, 1, 0] }}
        transition={{ duration: 1.35, ease: [0.14, 0.78, 0.24, 1] }}
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 2c4 5 5.5 9 5.5 14.5 0 2.2-.4 4-1.2 5.5L16 28l-4.3-6C11 20.5 10.5 18.7 10.5 16.5 10.5 11 12 7 16 2Z" fill="#f7f3ec" />
          <path d="M16 12.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z" fill="#8a5a32" />
          <path d="M10.8 20.5 7 25.5c1.8-.2 3.2-.2 4.6.6L16 28l4.4-1.9c1.4-.8 2.8-.8 4.6-.6l-3.8-5c-1.3 1-2.8 1.6-5.2 1.6s-3.9-.6-5.2-1.6Z" fill="#e7c7a4" />
          <path d="M14.2 27.2c-.2 1.6.2 2.8 1.8 3.6 1.6-.8 2-2 1.8-3.6" stroke="#ffb15a" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  )
}
