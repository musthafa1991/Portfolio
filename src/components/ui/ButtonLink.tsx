import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  download = false,
  external = false,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  download?: boolean
  external?: boolean
}) {
  const reduce = usePrefersReducedMotion()
  const tone =
    variant === 'primary'
      ? 'bg-sand-400 text-ink-950 hover:bg-sand-300'
      : 'border border-white/15 text-sand-50 hover:border-sand-400/70'

  return (
    <motion.a
      href={href}
      {...(download ? { download: true } : {})}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      whileHover={reduce ? undefined : { y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${tone}`}
    >
      {children}
    </motion.a>
  )
}
