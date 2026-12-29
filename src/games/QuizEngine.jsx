import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Burst } from '../components/ui'
import { sfx } from '../lib/sound'

// items: [{ q, photo?, options: [string], reactions?: [string], answer?, points? }]
export default function QuizEngine({ items, result }) {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)
  const done = i >= items.length
  const it = items[i]
  const graded = it?.answer !== undefined
  function choose(k) {
    setPick(k)
    if (graded) { const ok = k === it.answer; sfx(ok ? 'pop' : 'no'); if (ok) setScore((s) => s + 1) }
    else { sfx('pop'); if (it.points) setScore((s) => s + it.points[k]) }
  }
  function next() { setPick(null); setI(i + 1); if (i + 1 === items.length) sfx('win') }
  const restart = () => { setI(0); setScore(0); setPick(null) }
  return (
    <div className="glass relative mx-auto max-w-lg overflow-hidden rounded-3xl p-5 md:p-8">
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
          {done ? (
            <div className="py-6 text-center">
              <Burst />
              {(() => { const [h, p] = result(score, items.length); return <><h3 className="font-serif text-3xl text-gold">{h}</h3><p className="mt-3 text-lg">{p}</p></> })()}
              <button className="btn mt-6" onClick={restart}>Phir se khelo</button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gold">Sawaal {i + 1} / {items.length}</p>
              {it.photo && <img src={`photos/${it.photo}-sm.webp`} alt="A memory to guess" className="mx-auto my-3 max-h-72 w-full rounded-xl bg-black/20 object-contain" />}
              <h3 className="mt-1 mb-4 font-serif text-2xl">{it.q}</h3>
              <div className="space-y-3">
                {it.options.map((o, k) => {
                  const cls = pick === null ? '' : graded ? (k === it.answer ? 'on' : k === pick ? 'bad' : '') : k === pick ? 'on' : ''
                  return <button key={o} disabled={pick !== null} onClick={() => choose(k)} className={`opt ${cls}`}>{o}</button>
                })}
              </div>
              {pick !== null && (
                <motion.div className="mt-4 text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
                  <p className="font-hand text-2xl text-gold">{graded ? (pick === it.answer ? it.yes || 'Sahi! 💛' : 'Thoda sa miss! Chamakta wala dekho 🤭') : it.reactions?.[pick % it.reactions.length] ?? 'Note kar liya 😌'}</p>
                  <button className="btn mt-3" onClick={next}>{i + 1 === items.length ? 'Result dekho' : 'Aage'}</button>
                </motion.div>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
