import { useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'

const BASE = new THREE.Vector3(0, 0.55, 8.4)
const DIVE = new THREE.Vector3(0, 0, 0.85)
const LOOK = new THREE.Vector3(0, 0.1, 0)
const BASE_FOV = 40
const DIVE_FOV = 36

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function CameraRig() {
  const camera = useThree((s) => s.camera)
  const phase = useStore((s) => s.phase)
  const setInside = useStore((s) => s.setInside)
  const setIdle = useStore((s) => s.setIdle)

  const progress = useRef(0)
  const para = useRef(new THREE.Vector2(0, 0))
  const tmp = useRef(new THREE.Vector3())

  useFrame((state, dt) => {
    if (!window.__r3f) window.__r3f = state // debug aid

    const d = Math.min(dt, 0.1)
    const diveDur = 1.2
    const backDur = 0.6

    if (phase === 'diving' || phase === 'inside') {
      progress.current = Math.min(1, progress.current + d / diveDur)
      if (phase === 'diving' && progress.current >= 1) setInside()
    } else if (phase === 'returning') {
      progress.current = Math.max(0, progress.current - d / backDur)
      if (progress.current <= 0) setIdle()
    } else {
      progress.current = 0
    }

    const e = easeInOut(progress.current)

    // smoothed cursor parallax, fades out as we dive in
    const k = Math.min(1, d * 3)
    para.current.x += (state.pointer.x * 0.5 - para.current.x) * k
    para.current.y += (state.pointer.y * 0.3 - para.current.y) * k

    tmp.current.set(BASE.x + para.current.x * (1 - e), BASE.y + para.current.y * (1 - e), BASE.z)
    camera.position.lerpVectors(tmp.current, DIVE, e)

    const fov = THREE.MathUtils.lerp(BASE_FOV, DIVE_FOV, e)
    if (Math.abs(camera.fov - fov) > 0.001) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }

    camera.lookAt(LOOK)
  })

  return null
}
