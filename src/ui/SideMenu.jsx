import { useState } from 'react'
import { useStore } from '../store'
import { prayers } from '../data/prayers'

const LEFT = [
  { id: 'prayer', label: 'Молитва по теме' },
  { id: 'heroes', label: 'Герои Библии', soon: true },
  { id: 'stories', label: 'Истории', soon: true },
]
const RIGHT = [
  { id: 'facts', label: 'Удивительные факты', soon: true },
  { id: 'gospel', label: 'О Евангелии', soon: true },
  { id: 'power', label: 'Сила молитвы', soon: true },
]

export default function SideMenu() {
  const phase = useStore((s) => s.phase)
  const enter = useStore((s) => s.enterSection)
  const [openPrayer, setOpenPrayer] = useState(false)
  const hidden = phase !== 'idle'

  return (
    <nav className={`sidemenu ${hidden ? 'hidden' : ''}`} aria-hidden={hidden}>
      <div className="col left">
        {LEFT.map((it) => (
          <div className="menu-item-wrap" key={it.id}>
            <button
              className={`menu-item ${it.soon ? 'soon' : ''}`}
              disabled={it.soon}
              onClick={() => it.id === 'prayer' && setOpenPrayer((v) => !v)}
            >
              {it.label}
              {it.soon && <span className="badge">скоро</span>}
            </button>
            {it.id === 'prayer' && openPrayer && (
              <div className="topics">
                {prayers.map((p) => (
                  <button key={p.id} className="topic" onClick={() => enter('prayer', p.id)}>
                    {p.short}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="col right">
        {RIGHT.map((it) => (
          <div className="menu-item-wrap" key={it.id}>
            <button className={`menu-item ${it.soon ? 'soon' : ''}`} disabled={it.soon}>
              {it.label}
              {it.soon && <span className="badge">скоро</span>}
            </button>
          </div>
        ))}
      </div>
    </nav>
  )
}
