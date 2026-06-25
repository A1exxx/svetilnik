import { useState, useEffect } from 'react'
import { useStore } from '../store'
import { prayers } from '../data/prayers'

export default function ContentPanel() {
  const phase = useStore((s) => s.phase)
  const topic = useStore((s) => s.activeTopic)
  const exit = useStore((s) => s.exit)
  const [deep, setDeep] = useState(false)

  const show = phase === 'inside'
  const data = prayers.find((p) => p.id === topic)

  useEffect(() => {
    if (phase === 'idle') setDeep(false)
  }, [phase])

  return (
    <div className={`content ${show ? 'show' : ''}`} aria-hidden={!show}>
      {data && (
        <article className="scroll">
          <button className="back" onClick={exit}>← назад в кабинет</button>
          <p className="eyebrow">Молитва по теме</p>
          <h1>{data.title}</h1>
          <p className="prayer">{data.prayer}</p>
          <blockquote>
            {data.verseText}
            <cite>{data.verseRef}</cite>
          </blockquote>
          <div className="context">
            <h3>Контекст</h3>
            <p>{data.context}</p>
          </div>
          <button className="deeper" onClick={() => setDeep((v) => !v)}>
            {deep ? 'свернуть' : 'глубже →'}
          </button>
          {deep && (
            <div className="proclaim">
              <h3>Провозглашение</h3>
              <p>{data.proclamation}</p>
            </div>
          )}
        </article>
      )}
    </div>
  )
}
