import { Environment, ContactShadows, Sparkles } from '@react-three/drei'
import { useStore } from '../store'
import { HDRI } from '../assets'
import Book from './Book'
import Candle from './Candle'
import CameraRig from './CameraRig'
import Effects from './Effects'

export default function Scriptorium() {
  const dark = useStore((s) => s.theme === 'dark')

  return (
    <>
      {dark && <color attach="background" args={['#0a0806']} />}
      {dark && <fog attach="fog" args={['#0a0806', 7, 18]} />}

      {/* HDRI: barely lights in the dark, full daylight in the light theme (church windows shown) */}
      <Environment
        files={HDRI}
        environmentIntensity={dark ? 0.16 : 0.95}
        background={!dark}
        backgroundBlurriness={0.5}
        backgroundIntensity={0.9}
      />

      {dark ? (
        <>
          {/* dramatic warm key grazing the book out of darkness */}
          <spotLight position={[2.4, 4.2, 3.2]} angle={0.55} penumbra={1} intensity={9} distance={16} decay={1.5} color="#ffd9a0" />
          {/* faint cool fill so shadows aren't pure black */}
          <pointLight position={[-3.5, 1.2, 2]} intensity={1.1} distance={9} decay={1.8} color="#5a6cff" />
          <Candle position={[-2.0, -1.55, 1.05]} scale={1.05} baseIntensity={2.6} />
          <Candle position={[2.1, -1.5, 0.7]} scale={0.9} baseIntensity={2.1} />
        </>
      ) : (
        <>
          {/* soft daylight pouring in */}
          <directionalLight position={[5, 7, 3]} intensity={2.8} color="#fff5e6" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0002} />
          <ambientLight intensity={0.45} color="#fff" />
        </>
      )}

      {/* table */}
      <mesh position={[0, -1.78, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={dark ? '#1a120a' : '#b09773'} roughness={0.92} metalness={0} envMapIntensity={dark ? 0.25 : 0.8} />
      </mesh>

      <ContactShadows position={[0, -1.76, 0]} opacity={dark ? 0.92 : 0.5} blur={2.6} far={5} scale={16} resolution={1024} color="#000000" />

      <Book />

      <Sparkles
        count={dark ? 55 : 22}
        scale={[8, 5, 4]}
        position={[0, 0.6, 1.5]}
        size={2}
        speed={0.12}
        opacity={dark ? 0.55 : 0.14}
        color="#ffe6b0"
      />

      <CameraRig />
      <Effects />
    </>
  )
}
