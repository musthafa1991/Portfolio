import { lazy, Suspense, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { canUseWebGL } from '../../lib/webgl'
import { HeroFallback } from './HeroFallback'
import { WebGLBoundary } from './WebGLBoundary'

const HeroCanvas = lazy(() => import('./HeroCanvas'))

export function SpaceBackground() {
  const reduce = usePrefersReducedMotion()
  const [supported] = useState(canUseWebGL)
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {supported && !reduce ? (
        <div className="h-full w-full" aria-hidden="true">
          <WebGLBoundary>
            <Suspense fallback={<HeroFallback />}>
              <HeroCanvas />
            </Suspense>
          </WebGLBoundary>
        </div>
      ) : (
        <HeroFallback />
      )}
    </div>
  )
}
