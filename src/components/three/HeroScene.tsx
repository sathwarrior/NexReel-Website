import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import type { Group, Mesh } from 'three'

// window-level pointer: mouse hover aur touch drag dono se scene tilt hota hai
const pointer = { x: 0, y: 0 }

function usePointerTilt() {
  useEffect(() => {
    const track = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', track, { passive: true })
    window.addEventListener('pointerdown', track, { passive: true })
    return () => {
      window.removeEventListener('pointermove', track)
      window.removeEventListener('pointerdown', track)
    }
  }, [])
}

type FloatProps = {
  position: [number, number, number]
  offset: number
  speed?: number
  drift?: number
  children: ReactNode
}

function Float({ position, offset, speed = 1, drift = 0.35, children }: FloatProps) {
  const mesh = useRef<Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    const time = state.clock.elapsedTime * speed + offset
    mesh.current.position.y = position[1] + Math.sin(time) * drift
    mesh.current.rotation.x = Math.cos(time * 0.7) * 0.3
    mesh.current.rotation.y += 0.004 * speed
  })

  return (
    <mesh ref={mesh} position={position}>
      {children}
    </mesh>
  )
}

function FloatingShapes() {
  const group = useRef<Group>(null)
  usePointerTilt()

  useFrame(() => {
    if (!group.current) return
    // lerp se tilt smooth rehta hai, pointer hatane pe dheere wapas
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * 0.04
    group.current.rotation.x += (pointer.y * 0.2 - group.current.rotation.x) * 0.04
  })

  return (
    <group ref={group}>
      <Float position={[-3.4, 1.5, -1]} offset={0.8}>
        <torusGeometry args={[0.85, 0.32, 24, 64]} />
        <meshStandardMaterial color="#E75A8D" roughness={0.25} metalness={0.1} transparent opacity={0.9} />
      </Float>
      <Float position={[3.3, -1, -1.5]} offset={2.1} speed={0.8}>
        <icosahedronGeometry args={[0.95, 0]} />
        <meshStandardMaterial color="#FF85AE" roughness={0.3} flatShading transparent opacity={0.85} />
      </Float>
      <Float position={[2.7, 1.9, -3]} offset={4.2} speed={1.2} drift={0.25}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#F9A8C9" roughness={0.15} transparent opacity={0.95} />
      </Float>
      <Float position={[-2.7, -2, -2]} offset={1.5} speed={0.9} drift={0.3}>
        <capsuleGeometry args={[0.35, 0.8, 8, 24]} />
        <meshStandardMaterial color="#E75A8D" roughness={0.35} transparent opacity={0.8} />
      </Float>
      <Float position={[-0.7, 2.5, -4]} offset={3.2} speed={0.7} drift={0.45}>
        <torusGeometry args={[0.45, 0.16, 20, 48]} />
        <meshStandardMaterial color="#FF85AE" roughness={0.25} transparent opacity={0.85} />
      </Float>
      <Float position={[0.9, -2.4, -3]} offset={5} speed={1.1} drift={0.3}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial color="#F2B6CD" roughness={0.3} flatShading transparent opacity={0.75} />
      </Float>
    </group>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} />
        <hemisphereLight args={['#FFD7E6', '#FFFFFF', 0.8]} />
        <FloatingShapes />
      </Canvas>
    </div>
  )
}
