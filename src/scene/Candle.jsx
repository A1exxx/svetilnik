import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Candle({ position = [0, 0, 0], scale = 1, baseIntensity = 9 }) {
  const light = useRef()
  const flame = useRef()
  const seed = position[0] * 3.1 + position[2] * 1.7

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const flicker =
      1 + Math.sin(t * 7.3 + seed) * 0.12 + Math.sin(t * 13.1 + seed) * 0.06 + Math.sin(t * 2.6 + seed) * 0.1
    if (light.current) light.current.intensity = baseIntensity * flicker
    if (flame.current) {
      flame.current.scale.y = 1 + Math.sin(t * 12 + seed) * 0.14
      flame.current.position.x = Math.sin(t * 9 + seed) * 0.006
    }
  })

  return (
    <group position={position} scale={scale}>
      {/* wax body */}
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.075, 0.085, 0.52, 18]} />
        <meshStandardMaterial color="#ece0c4" roughness={0.55} />
      </mesh>
      {/* melted top */}
      <mesh position={[0, 0.53, 0]}>
        <sphereGeometry args={[0.08, 16, 12]} />
        <meshStandardMaterial color="#f3ead2" roughness={0.4} />
      </mesh>
      {/* flame (emissive, blooms) */}
      <mesh ref={flame} position={[0, 0.64, 0]}>
        <coneGeometry args={[0.045, 0.17, 14]} />
        <meshStandardMaterial color="#fff0c0" emissive="#ffb24a" emissiveIntensity={6} toneMapped={false} />
      </mesh>
      <pointLight ref={light} position={[0, 0.66, 0]} distance={7} decay={1.7} color="#ffb14a" intensity={baseIntensity} />
    </group>
  )
}
