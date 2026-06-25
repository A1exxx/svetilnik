import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshPortalMaterial, RoundedBox, useTexture } from '@react-three/drei'
import { damp } from 'maath/easing'
import * as THREE from 'three'
import { useStore } from '../store'
import { LEATHER } from '../assets'

const W = 2.5
const H = 3.5

export default function Book() {
  const phase = useStore((s) => s.phase)
  const dark = useStore((s) => s.theme === 'dark')
  const open = phase === 'diving' || phase === 'inside'

  const coverPivot = useRef()
  const portalMat = useRef()

  const [nor, arm] = useTexture([LEATHER.normal, LEATHER.arm])
  nor.wrapS = nor.wrapT = THREE.RepeatWrapping
  nor.repeat.set(1.4, 2)
  arm.wrapS = arm.wrapT = THREE.RepeatWrapping
  arm.repeat.set(1.4, 2)

  useFrame((_s, dt) => {
    if (coverPivot.current) damp(coverPivot.current.rotation, 'y', open ? -2.55 : 0, 0.4, dt)
    if (portalMat.current) damp(portalMat.current, 'blend', open ? 1 : 0, 0.32, dt)
  })

  const gold = {
    color: '#cda14a',
    metalness: 1,
    roughness: 0.26,
    envMapIntensity: dark ? 0.8 : 1.6,
    emissive: '#3a2a08',
    emissiveIntensity: dark ? 0.55 : 0.15,
  }
  const leather = {
    normalMap: nor,
    roughnessMap: arm,
    roughness: 1,
    metalness: 0,
    normalScale: new THREE.Vector2(0.7, 0.7),
    envMapIntensity: dark ? 0.55 : 1.2,
  }

  return (
    <group rotation={[-0.12, 0.08, 0]}>
      {/* page block */}
      <RoundedBox args={[W, H, 0.34]} radius={0.025} smoothness={3} position={[0, 0, -0.13]} castShadow receiveShadow>
        <meshStandardMaterial color="#e6dabb" roughness={0.85} metalness={0} envMapIntensity={dark ? 0.3 : 0.9} />
      </RoundedBox>

      {/* gilded page edges */}
      <mesh position={[W / 2 - 0.015, 0, -0.13]}><boxGeometry args={[0.05, H - 0.06, 0.34]} /><meshStandardMaterial {...gold} /></mesh>
      <mesh position={[0, H / 2 - 0.015, -0.13]}><boxGeometry args={[W - 0.06, 0.05, 0.34]} /><meshStandardMaterial {...gold} /></mesh>
      <mesh position={[0, -H / 2 + 0.015, -0.13]}><boxGeometry args={[W - 0.06, 0.05, 0.34]} /><meshStandardMaterial {...gold} /></mesh>

      {/* spine */}
      <RoundedBox args={[0.22, H + 0.14, 0.46]} radius={0.06} smoothness={4} position={[-W / 2 - 0.05, 0, -0.13]} castShadow>
        <meshStandardMaterial color="#2e150c" {...leather} />
      </RoundedBox>
      {[-1.15, -0.42, 0.42, 1.15].map((y) => (
        <mesh key={y} position={[-W / 2 - 0.05, y, 0.11]}>
          <boxGeometry args={[0.24, 0.05, 0.05]} />
          <meshStandardMaterial {...gold} emissiveIntensity={dark ? 0.4 : 0.1} />
        </mesh>
      ))}

      {/* the page we dive into — portal */}
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[W - 0.14, H - 0.14]} />
        <MeshPortalMaterial ref={portalMat} blend={0} blur={0.4} side={THREE.DoubleSide}>
          <color attach="background" args={['#f1e3c8']} />
          <ambientLight intensity={1.6} />
          <pointLight position={[0, 0.6, 3]} intensity={9} color="#ffe6b0" />
          <mesh position={[0, 0, -3]}>
            <planeGeometry args={[20, 20]} />
            <meshBasicMaterial color="#ede0c2" />
          </mesh>
        </MeshPortalMaterial>
      </mesh>

      {/* front cover, hinged on the left edge */}
      <group ref={coverPivot} position={[-W / 2, 0, 0.085]}>
        <group position={[W / 2, 0, 0]}>
          <RoundedBox args={[W, H, 0.08]} radius={0.035} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#3c1b10" {...leather} />
          </RoundedBox>
          {/* gold border frame */}
          {[
            [0, H / 2 - 0.26, W - 0.5, 0.035],
            [0, -H / 2 + 0.26, W - 0.5, 0.035],
            [W / 2 - 0.26, 0, 0.035, H - 0.5],
            [-W / 2 + 0.26, 0, 0.035, H - 0.5],
          ].map(([x, y, w, h], i) => (
            <mesh key={i} position={[x, y, 0.045]}>
              <boxGeometry args={[w, h, 0.02]} />
              <meshStandardMaterial {...gold} />
            </mesh>
          ))}
          {/* cross emblem */}
          <mesh position={[0, 0.12, 0.05]}><boxGeometry args={[0.12, 1.2, 0.055]} /><meshStandardMaterial {...gold} /></mesh>
          <mesh position={[0, 0.52, 0.05]}><boxGeometry args={[0.66, 0.12, 0.055]} /><meshStandardMaterial {...gold} /></mesh>
        </group>
      </group>

      {/* ribbon bookmark */}
      <mesh position={[0.55, -0.4, 0.05]}>
        <boxGeometry args={[0.07, 2.2, 0.012]} />
        <meshStandardMaterial color="#7a2418" roughness={0.6} envMapIntensity={dark ? 0.5 : 1} />
      </mesh>
    </group>
  )
}
