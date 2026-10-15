import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { useTheme } from '../hooks/useTheme.jsx'

function Knot({ color }) {
  const ref = useRef()
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.15
    ref.current.rotation.y += delta * 0.2
 ref.current.position.y = Math.sin(state.elapsedTime * 0.8) * 0.15
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  )
}

function createParticles(count) {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 1.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
}

const PARTICLES = createParticles(350)

function Particles({ color, positions = PARTICLES }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.05
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color={color} transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  const { theme } = useTheme()
  const primary = theme === 'dark' ? '#8b5cf6' : '#7c3aed'
  const secondary = theme === 'dark' ? '#22d3ee' : '#0891b2'
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.5], fov: 50 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 4, 4]} intensity={30} color={secondary} />
      <Knot color={primary} />
      <Particles color={secondary} />
    </Canvas>
  )
}
