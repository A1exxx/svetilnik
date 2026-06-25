import { useStore } from '../store'

export default function ThemeToggle() {
  const theme = useStore((s) => s.theme)
  const toggle = useStore((s) => s.toggleTheme)
  const phase = useStore((s) => s.phase)

  return (
    <button className="theme-toggle" onClick={toggle} disabled={phase !== 'idle'} aria-label="Сменить тему">
      {theme === 'dark' ? 'Открыть окно' : 'Зажечь свечи'}
    </button>
  )
}
