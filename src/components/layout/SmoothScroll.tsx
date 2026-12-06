import type { LenisOptions } from 'lenis'
import { ReactLenis } from 'lenis/react'
import { useEffect, type ReactNode } from 'react'
import 'lenis/dist/lenis.css'

const lenisOptions: LenisOptions = {
  autoRaf: true,
  lerp: 0.085,
  smoothWheel: true,
  anchors: true,
  respectReducedMotion: true,
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = (event.target as Element | null)?.closest('a')
      const href = anchor?.getAttribute('href')
      if (!href?.startsWith('#')) return
      const id = href.slice(1)
      if (!id || !document.getElementById(id)) return
      event.preventDefault()
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  )
}
