import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

// individual floating mesh with sin-wave vertical drift
function Float({ position, offset, speed = 1, drift = 0.35, size = 0.5 }: { position: [number, number, number]; offset: number; speed?: number; drift?: number; size?: number }) {
  const meshRef = useRef<THREE.Mesh | null>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.elapsedTime * speed + offset
    meshRef.current.position.y = position[1] + Math.sin(time) * drift
    meshRef.current.rotation.y += 0.004 * speed
    meshRef.current.rotation.x += Math.cos(time * 0.7) * 0.15
  })

  // pick materials based on rose palette
  const colors = ['#E75A8D', '#FF85AE', '#F9A8C9', '#F2B6CD']
  const color = colors[Math.floor(Math.random() * colors.length)]

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.25} metalness={0.1} transparent opacity={0.9} />
    </mesh>
  )
}

// main floating shapes group — reacts to mouse/touch tilt
export default function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null)
  const pointer = { x: 0, y: 0 }

  // track pointer for tilt effect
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

  useFrame(() => {
    if (!groupRef.current) return
    // lerp towards pointer offset, creating smooth follow
    groupRef.current.rotation.y += (pointer.x * 0.35 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.x += (pointer.y * 0.2 - groupRef.current.rotation.x) * 0.04
  })

  return (
    <group ref={groupRef}>
      <Float position={[-3.4, 1.5, -1]} offset={0.8} size={0.85} />
      <Float position={[3.3, -1, -1.5]} offset={2.1} speed={0.8} size={0.75} />
      <Float position={[2.7, 1.9, -3]} offset={4.2} speed={1.2} drift={0.25} size={0.65} />
      <Float position={[-2.7, -2, -2]} offset={1.5} speed={0.9} drift={0.3} size={0.55} />
      <Float position={[-0.7, 2.5, -4]} offset={3.2} speed={0.7} drift={0.45} size={0.7} />
      <Float position={[0.9, -2.4, -3]} offset={5} speed={1.1} drift={0.3} size={0.6} />
    </group>
  )
}