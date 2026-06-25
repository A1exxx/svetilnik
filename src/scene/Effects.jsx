import { EffectComposer, Bloom, Vignette, Noise, DepthOfField } from '@react-three/postprocessing'
import { useStore } from '../store'

export default function Effects() {
  const dark = useStore((s) => s.theme === 'dark')
  return (
    <EffectComposer disableNormalPass>
      <DepthOfField target={[0, 0, 0]} worldFocusRange={5} bokehScale={dark ? 5 : 3.5} />
      <Bloom
        intensity={dark ? 1.5 : 0.5}
        luminanceThreshold={dark ? 0.55 : 0.8}
        luminanceSmoothing={0.2}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.22} darkness={dark ? 0.95 : 0.5} />
      <Noise opacity={dark ? 0.05 : 0.022} premultiply />
    </EffectComposer>
  )
}
