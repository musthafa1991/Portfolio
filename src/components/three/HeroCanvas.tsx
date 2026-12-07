import { Html } from '@react-three/drei'
import { skillBodies } from '../../data/skills'
import { labelPortal } from '../../lib/labelPortal'

const orbitPace = { current: 1 }
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber'
import { useScroll } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  MathUtils,
  Vector3,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type Object3D,
  type Points,
} from 'three'

interface PlanetSpec {
  id: string
  orbit: number
  size: number
  color: string
  speed: number
  start: number
  ring?: boolean
  moon?: boolean
}

const planets: PlanetSpec[] = [
  { id: 'ember', orbit: 0.82, size: 0.07, color: '#e4d2b0', speed: 0.46, start: 0.5 },
  { id: 'tide', orbit: 1.28, size: 0.11, color: '#6f9eae', speed: 0.32, start: 2.05, moon: true },
  { id: 'dune', orbit: 1.78, size: 0.085, color: '#c47b62', speed: 0.22, start: 3.5 },
  { id: 'halo', orbit: 2.42, size: 0.18, color: '#c9a27a', speed: 0.13, start: 5.05, ring: true },
]

function bodyLabel(id: string) {
  return skillBodies.find((body) => body.id === id)?.label ?? id
}

function StarTunnel({ paused }: { paused: boolean }) {
  const points = useRef<Points>(null)
  const geometry = useMemo(() => {
    const count = 1100
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 1.6 + Math.random() * 6.5
      const angle = Math.random() * Math.PI * 2
      positions[index * 3] = Math.cos(angle) * radius
      positions[index * 3 + 1] = (Math.random() - 0.5) * radius * 0.85
      positions[index * 3 + 2] = 5 - Math.random() * 38
    }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    if (paused || !points.current) return
    points.current.rotation.z += delta * 0.012 * orbitPace.current
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#f4efe6" size={0.028} sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}

function Galaxy({ paused }: { paused: boolean }) {
  const points = useRef<Points>(null)
  const geometry = useMemo(() => {
    const count = 640
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const arm = index % 3
      const along = index / count
      const radius = 0.4 + along * 3.6
      const angle = along * Math.PI * 7 + arm * ((Math.PI * 2) / 3)
      const scatter = (Math.random() - 0.5) * 0.26 * (0.35 + along)
      positions[index * 3] = Math.cos(angle) * radius + scatter
      positions[index * 3 + 1] = (Math.random() - 0.5) * 0.14
      positions[index * 3 + 2] = Math.sin(angle) * radius + scatter
    }
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    if (paused || !points.current) return
    points.current.rotation.y += delta * (orbitPace.current > 1 ? 0.7 : 0.04)
  })

  return (
    <points ref={points} geometry={geometry} rotation={[1.15, 0.4, 0]} position={[0.2, 0, -0.6]}>
      <pointsMaterial color="#d9c3a6" size={0.02} sizeAttenuation transparent opacity={0.5} depthWrite={false} />
    </points>
  )
}

function Shockwave() {
  const mesh = useRef<Mesh>(null)
  const material = useRef<MeshBasicMaterial>(null)

  useFrame(({ clock }) => {
    const cycle = (clock.elapsedTime % 1.7) / 1.7
    if (mesh.current) mesh.current.scale.setScalar(1 + cycle * 2.8)
    if (material.current) material.current.opacity = 0.5 * (1 - cycle)
  })

  return (
    <mesh ref={mesh} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.16, 0.2, 48]} />
      <meshBasicMaterial
        ref={material}
        color="#f6e7cf"
        transparent
        opacity={0.45}
        side={DoubleSide}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}

function Moon({ paused }: { paused: boolean }) {
  const pivot = useRef<Group>(null)

  useFrame((_, delta) => {
    if (paused || !pivot.current) return
    pivot.current.rotation.y += delta * 1.2
  })

  return (
    <group ref={pivot}>
      <mesh position={[0.24, 0.03, 0]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshStandardMaterial color="#ddd6cb" roughness={0.9} />
      </mesh>
    </group>
  )
}

function ignoreUiClick(event: ThreeEvent<MouseEvent>) {
  const target = event.nativeEvent.target
  return target instanceof Element && Boolean(target.closest('a, button, input, textarea, select, label, form, [data-skill-gate]'))
}

function Planet({
  planet,
  paused,
  focused,
  sealed,
  onSelect,
  registry,
}: {
  planet: PlanetSpec
  paused: boolean
  focused: boolean
  sealed: boolean
  onSelect: (id: string) => void
  registry: MutableRefObject<Map<string, Object3D>>
}) {
  const pivot = useRef<Group>(null)
  const body = useRef<Group>(null)

  useEffect(() => {
    const node = body.current
    const bodies = registry.current
    if (!node) return
    bodies.set(planet.id, node)
    return () => {
      bodies.delete(planet.id)
    }
  }, [planet.id, registry])

  useFrame((_, delta) => {
    if (!paused && pivot.current) pivot.current.rotation.y += delta * planet.speed * orbitPace.current
    if (!body.current) return
    const next = MathUtils.lerp(body.current.scale.x, focused ? 1.22 : 1, 0.12)
    body.current.scale.setScalar(next)
  })

  const pick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (ignoreUiClick(event)) return
    onSelect(planet.id)
  }

  return (
    <group ref={pivot} rotation={[0, planet.start, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}>
        <ringGeometry args={[planet.orbit - 0.005, planet.orbit + 0.005, 128]} />
        <meshBasicMaterial color="#f7f3ec" transparent opacity={0.22} side={DoubleSide} depthWrite={false} />
      </mesh>
      <group ref={body} position={[planet.orbit, 0, 0]}>
        <mesh onClick={pick}>
          <sphereGeometry args={[Math.max(planet.size * 2.8, 0.32), 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[planet.size, 28, 28]} />
          <meshStandardMaterial color={planet.color} roughness={0.68} metalness={0.06} emissive={planet.color} emissiveIntensity={focused ? 0.28 : 0.05} />
        </mesh>
        {planet.ring ? (
          <mesh rotation={[Math.PI / 2.35, 0.2, 0]} raycast={() => null}>
            <ringGeometry args={[planet.size * 1.45, planet.size * 2.2, 64]} />
            <meshBasicMaterial color="#ead7be" transparent opacity={0.75} side={DoubleSide} />
          </mesh>
        ) : null}
        {planet.moon ? <Moon paused={paused} /> : null}
        {focused ? <Shockwave /> : null}
        {sealed ? null : (
          <Html portal={labelPortal} position={[0, planet.size + 0.08, 0]} center zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-sand-100">{bodyLabel(planet.id)}</span>
          </Html>
        )}
      </group>
    </group>
  )
}

function Sun({
  paused,
  focused,
  sealed,
  onSelect,
  registry,
}: {
  paused: boolean
  focused: boolean
  sealed: boolean
  onSelect: (id: string) => void
  registry: MutableRefObject<Map<string, Object3D>>
}) {
  const body = useRef<Group>(null)

  useEffect(() => {
    const node = body.current
    const bodies = registry.current
    if (!node) return
    bodies.set('sun', node)
    return () => {
      bodies.delete('sun')
    }
  }, [registry])

  useFrame(() => {
    if (!body.current || paused) return
    const next = MathUtils.lerp(body.current.scale.x, focused ? 1.12 : 1, 0.1)
    body.current.scale.setScalar(next)
  })

  const pick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (ignoreUiClick(event)) return
    onSelect('sun')
  }

  return (
    <group ref={body}>
      <mesh onClick={pick}>
        <sphereGeometry args={[0.58, 20, 20]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh raycast={() => null}>
        <sphereGeometry args={[0.24, 32, 32]} />
        <meshBasicMaterial color="#fff1d2" />
      </mesh>
      <mesh raycast={() => null}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color="#e7c7a4" transparent opacity={0.28} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight color="#ffd9a8" intensity={18} distance={12} />
      {focused ? <Shockwave /> : null}
      {sealed ? null : (
        <Html portal={labelPortal} position={[0, 0.34, 0]} center zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-sand-100">{bodyLabel('sun')}</span>
        </Html>
      )}
    </group>
  )
}

function CameraRig({
  paused,
  focus,
  clearFocus,
  registry,
}: {
  paused: boolean
  focus: string | null
  clearFocus: () => void
  registry: MutableRefObject<Map<string, Object3D>>
}) {
  const { scrollYProgress } = useScroll()
  const focusScroll = useRef(0)
  const desired = useRef(new Vector3())
  const look = useRef(new Vector3())
  const bodyPos = useRef(new Vector3())
  const seenFocus = useRef<string | null>(null)

  useFrame((state) => {
    const progress = paused ? 0 : scrollYProgress.get()
    if (focus && seenFocus.current !== focus) {
      seenFocus.current = focus
      focusScroll.current = progress
    }
    if (!focus) seenFocus.current = null
    if (focus && Math.abs(progress - focusScroll.current) > 0.012) {
      clearFocus()
      return
    }

    const target = focus ? registry.current.get(focus) : undefined
    if (target) {
      target.getWorldPosition(bodyPos.current)
      const distance = focus === 'sun' ? 1.7 : 1.25
      desired.current.set(bodyPos.current.x + 0.45, bodyPos.current.y + 0.28, bodyPos.current.z + distance)
      look.current.copy(bodyPos.current)
    } else {
      const travel = progress * 26
      desired.current.set(0.15, 0.22, 6.15 - travel)
      look.current.set(1.05 * (1 - Math.min(progress * 1.4, 1)), 0, desired.current.z - 7)
    }

    state.camera.position.lerp(desired.current, focus ? 0.07 : 0.08)
    state.camera.lookAt(look.current)
  })

  return null
}

function Universe({
  paused,
  focus,
  sealed,
  onSelect,
  registry,
}: {
  paused: boolean
  focus: string | null
  sealed: boolean
  onSelect: (id: string) => void
  registry: MutableRefObject<Map<string, Object3D>>
}) {
  const system = useRef<Group>(null)

  useFrame((state) => {
    const current = system.current
    if (!current || paused) return
    const targetX = 0.58 + state.pointer.y * 0.08
    const targetY = 0.2 + state.pointer.x * 0.16
    current.rotation.x = MathUtils.lerp(current.rotation.x, targetX, 0.04)
    current.rotation.y = MathUtils.lerp(current.rotation.y, targetY, 0.04)
  })

  return (
    <>
      <StarTunnel paused={paused} />
      <group ref={system} position={[1.2, -0.05, 0]} rotation={[0.58, 0.2, 0]}>
        <Galaxy paused={paused} />
        <Sun
          paused={paused}
          focused={focus === 'sun'}
          sealed={sealed}
          onSelect={onSelect}
          registry={registry}
        />
        {planets.map((planet) => (
          <Planet
            key={planet.id}
            planet={planet}
            paused={paused}
            focused={focus === planet.id}
            sealed={sealed}
            onSelect={onSelect}
            registry={registry}
          />
        ))}
      </group>
    </>
  )
}

export default function HeroCanvas() {
  const [hidden, setHidden] = useState(false)
  const [focus, setFocus] = useState<string | null>(null)
  const [sealed, setSealed] = useState(false)
  const registry = useRef(new Map<string, Object3D>())
  const openTimer = useRef(0)
  const paused = hidden

  useEffect(() => {
    const onChange = () => setHidden(document.hidden)
    const onClose = () => {
      window.clearTimeout(openTimer.current)
      setFocus(null)
      setSealed(false)
    }
    const onSpin = (event: Event) => {
      orbitPace.current = (event as CustomEvent<boolean>).detail ? 6 : 1
    }
    document.addEventListener('visibilitychange', onChange)
    window.addEventListener('close-skill-body', onClose)
    window.addEventListener('skill-orbit', onSpin)
    return () => {
      document.removeEventListener('visibilitychange', onChange)
      window.removeEventListener('close-skill-body', onClose)
      window.removeEventListener('skill-orbit', onSpin)
      orbitPace.current = 1
      window.clearTimeout(openTimer.current)
    }
  }, [])

  const onSelect = (id: string) => {
    window.clearTimeout(openTimer.current)
    setFocus(id)
    openTimer.current = window.setTimeout(() => {
      setSealed(true)
      window.dispatchEvent(new CustomEvent('open-skill-body', { detail: id }))
    }, 640)
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0.15, 0.22, 6.15], fov: 36 }}
      frameloop={paused ? 'demand' : 'always'}
      eventSource={document.body}
      eventPrefix="client"
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <hemisphereLight color="#f6f1e8" groundColor="#10141c" intensity={0.28} />
      <ambientLight intensity={0.14} />
      <Universe paused={paused} focus={focus} sealed={sealed} onSelect={onSelect} registry={registry} />
      <CameraRig paused={paused} focus={focus} clearFocus={() => setFocus(null)} registry={registry} />
    </Canvas>
  )
}
