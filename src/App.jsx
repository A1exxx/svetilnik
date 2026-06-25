import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect } from 'react'
import { useStore } from './store'
import Scriptorium from './scene/Scriptorium'
import SideMenu from './ui/SideMenu'
import ThemeToggle from './ui/ThemeToggle'
import ContentPanel from './ui/ContentPanel'

export default function App() {
  const theme = useStore((s) => s.theme)
  const phase = useStore((s) => s.phase)
  const idle = phase === 'idle'

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  return (
    <div className="app">
      <Canvas
        className="canvas"
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.55, 8.4], fov: 40, near: 0.1, far: 100 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <Scriptorium />
        </Suspense>
      </Canvas>

      <div className="overlay">
        <header className={`topbar ${idle ? '' : 'dim'}`}>
          <div className="brand">Светильник</div>
          <ThemeToggle />
        </header>
        <SideMenu />
        <div className={`hint ${idle ? '' : 'hidden'}`}>выберите раздел — и камера откроет книгу</div>
        <ContentPanel />
      </div>
    </div>
  )
}
