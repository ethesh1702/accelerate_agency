import { Float, Line, PointMaterial, Points } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const pseudoRandom = (index: number, seed: number) => {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function segmentPoints(
  from: [number, number, number],
  to: [number, number, number],
  count: number,
  startIndex: number,
) {
  const points: number[] = []
  for (let index = 0; index < count; index += 1) {
    const progress = count === 1 ? 0 : index / (count - 1)
    const jitter = (pseudoRandom(startIndex + index, 4) - 0.5) * 0.11
    points.push(
      THREE.MathUtils.lerp(from[0], to[0], progress) + jitter,
      THREE.MathUtils.lerp(from[1], to[1], progress) + jitter,
      THREE.MathUtils.lerp(from[2], to[2], progress) + (pseudoRandom(startIndex + index, 5) - 0.5) * 0.28,
    )
  }
  return points
}

function AccelerateField({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const points = useMemo(() => {
    const aShape = [
      ...segmentPoints([-1.75, -1.45, 0], [0, 1.65, 0], 46, 0),
      ...segmentPoints([0, 1.65, 0], [1.75, -1.45, 0], 46, 50),
      ...segmentPoints([-0.78, -0.12, 0], [0.82, -0.12, 0], 30, 100),
    ]

    for (let index = 0; index < 64; index += 1) {
      const angle = pseudoRandom(index, 9) * Math.PI * 2
      const radius = 1.6 + pseudoRandom(index, 10) * 1.35
      aShape.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.72,
        (pseudoRandom(index, 11) - 0.5) * 1.1,
      )
    }

    return new Float32Array(aShape)
  }, [])

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.16, 0.045)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.08, 0.045)
    group.current.rotation.z += delta * 0.012
  })

  return (
    <group ref={group}>
      <Points positions={points} stride={3} frustumCulled>
        <PointMaterial transparent color="#5026f2" size={0.052} sizeAttenuation depthWrite={false} opacity={0.78} />
      </Points>
      <Line points={[[-1.75, -1.45, 0], [0, 1.65, 0], [1.75, -1.45, 0]]} color="#5026f2" lineWidth={0.75} transparent opacity={0.24} />
      <Line points={[[-0.78, -0.12, 0], [0.82, -0.12, 0]]} color="#4d4d4d" lineWidth={0.65} transparent opacity={0.22} />
    </group>
  )
}

export default function HeroScene() {
  const [reducedMotion, setReducedMotion] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 600px)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        frameloop={reducedMotion ? 'demand' : 'always'}
        camera={{ position: [0, 0, 5.4], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        {reducedMotion ? (
          <AccelerateField reducedMotion />
        ) : (
          <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.18}>
            <AccelerateField reducedMotion={false} />
          </Float>
        )}
      </Canvas>
    </div>
  )
}
