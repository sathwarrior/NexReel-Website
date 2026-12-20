import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import FloatingShapes from './FloatingShapes'
import Fallback from './Fallback'

// Lazy-loadable Three.js scene — falls back to static when reduced motion or load fails.
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} />
      <hemisphereLight args={['#FFD7E6', '#FFFFFF', 0.8] } />
      <Suspense fallback={<Fallback />}>
        <FloatingShapes />
      </Suspense>
    </Canvas>
  )
}