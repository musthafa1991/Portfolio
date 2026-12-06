import { motion, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const trailCount = 5

function CursorComet() {
  const x = useMotionValue(-40)
  const y = useMotionValue(-40)
  const opacity = useMotionValue(0)
  const scale = useMotionValue(1)
  const trailX0 = useMotionValue(-40)
  const trailX1 = useMotionValue(-40)
  const trailX2 = useMotionValue(-40)
  const trailX3 = useMotionValue(-40)
  const trailX4 = useMotionValue(-40)
  const trailY0 = useMotionValue(-40)
  const trailY1 = useMotionValue(-40)
  const trailY2 = useMotionValue(-40)
  const trailY3 = useMotionValue(-40)
  const trailY4 = useMotionValue(-40)
  const trailX = [trailX0, trailX1, trailX2, trailX3, trailX4]
  const trailY = [trailY0, trailY1, trailY2, trailY3, trailY4]

  useEffect(() => {
    let pointerX = -40
    let pointerY = -40
    const points = Array.from({ length: trailCount }, () => ({ x: -40, y: -40 }))
    let frame = 0

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      opacity.set(1)
      const target = event.target
      const hot = target instanceof Element && Boolean(target.closest('a, button'))
      scale.set(hot ? 1.65 : 1)
    }
    const onLeave = () => opacity.set(0)

    const xs = [trailX0, trailX1, trailX2, trailX3, trailX4]
    const ys = [trailY0, trailY1, trailY2, trailY3, trailY4]
    const tick = () => {
      let previousX = pointerX
      let previousY = pointerY
      x.set(previousX - 7)
      y.set(previousY - 7)
      points.forEach((point, index) => {
        point.x += (previousX - point.x) * 0.38
        point.y += (previousY - point.y) * 0.38
        xs[index].set(point.x - 3)
        ys[index].set(point.y - 3)
        previousX = point.x
        previousY = point.y
      })
      frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [
    opacity,
    scale,
    trailX0,
    trailX1,
    trailX2,
    trailX3,
    trailX4,
    trailY0,
    trailY1,
    trailY2,
    trailY3,
    trailY4,
    x,
    y,
  ])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {trailX.map((trail, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-sand-200"
          style={{
            x: trail,
            y: trailY[index],
            opacity,
            width: 8 - index,
            height: 8 - index,
          }}
        />
      ))}
      <motion.span
        className="absolute h-3.5 w-3.5 text-sand-100"
        style={{ x, y, opacity, scale }}
      >
        <svg viewBox="0 0 16 16" className="h-full w-full fill-current">
          <path d="M8 0.6 9.5 6.5 15.4 8 9.5 9.5 8 15.4 6.5 9.5 0.6 8 6.5 6.5 8 0.6Z" />
        </svg>
      </motion.span>
    </div>
  )
}

interface Spark {
  id: number
  x: number
  y: number
  interactive: boolean
}

function ClickSpark() {
  const [sparks, setSparks] = useState<Spark[]>([])
  const nextId = useRef(0)

  useEffect(() => {
    const timers = new Set<number>()
    const onDown = (event: PointerEvent) => {
      const target = event.target
      const spark: Spark = {
        id: nextId.current,
        x: event.clientX,
        y: event.clientY,
        interactive: target instanceof Element && Boolean(target.closest('a, button')),
      }
      nextId.current += 1
      setSparks((current) => [...current.slice(-6), spark])
      const timer = window.setTimeout(() => {
        timers.delete(timer)
        setSparks((current) => current.filter((item) => item.id !== spark.id))
      }, 680)
      timers.add(timer)
    }
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65]">
      {sparks.map((spark) => (
        <Burst key={spark.id} spark={spark} />
      ))}
    </div>
  )
}

function Burst({ spark }: { spark: Spark }) {
  const rays = spark.interactive ? 8 : 6
  const distance = spark.interactive ? 28 : 18

  return (
    <>
      {spark.interactive ? (
        <motion.span
          className="absolute h-3 w-3 rounded-full border border-sand-300"
          style={{ left: spark.x, top: spark.y }}
          initial={{ x: '-50%', y: '-50%', scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 3.4, opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        />
      ) : null}
      {Array.from({ length: rays }, (_, index) => {
        const angle = (index / rays) * Math.PI * 2
        return (
          <motion.span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-sand-100"
            style={{ left: spark.x, top: spark.y }}
            initial={{ opacity: 1, x: 0, y: 0 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              opacity: 0,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )
      })}
    </>
  )
}

export function CustomCursor() {
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  if (reduce) return null

  return (
    <>
      {fine ? <CursorComet /> : null}
      <ClickSpark />
    </>
  )
}
