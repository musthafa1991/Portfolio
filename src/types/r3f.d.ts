import type { ThreeElements } from '@react-three/fiber'

declare module 'react' {
  namespace JSX {
    // Augment React's JSX so Three.js elements type-check. The body stays empty on purpose.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends ThreeElements {}
  }
}
