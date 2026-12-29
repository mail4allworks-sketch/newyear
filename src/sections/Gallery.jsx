import { useState } from 'react'
import { motion } from 'framer-motion'
import { Modal, Reveal, Section, src } from '../components/ui'
import { config } from '../data/config'

export default function Gallery() {
  const [view, setView] = useState(null)
  const groups = []
  config.gallery.forEach((p) => {
    if (p.type === 'wide') groups.push(p)
    else Array.isArray(groups.at(-1)) ? groups.at(-1).push(p) : groups.push([p])
  })
  return (
    <Section id="world" kicker="hamari chhoti si duniya" title="Woh pal jo kabhi nahi bhoolne">
      <div className="space-y-12">
        {groups.map((g, i) => Array.isArray(g) ? (
          <div key={i} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-7">
            {g.map((p, j) => (
              <Reveal key={p.photo} delay={(j % 3) * 0.1}>
                <motion.button onClick={() => setView(p)} className="paper block w-full rounded-sm p-2 pb-3 text-left md:p-3" style={{ rotate: j % 2 ? 2 : -2 }} whileHover={{ rotate: 0, scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <img src={src(p.photo, true)} alt={p.caption} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" style={{ objectPosition: p.focus }} />
                  <span className="mt-2 block font-hand text-lg leading-tight md:text-xl">{p.caption}</span>
                  <span className="mt-1 block text-[11px] text-wine">{[p.date, p.note].filter(Boolean).join(' · ')}</span>
                </motion.button>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal key={i}>
            <button onClick={() => setView(g)} className="relative block h-[68svh] max-h-[640px] min-h-96 w-full overflow-hidden rounded-3xl shadow-2xl">
              <img src={src(g.photo)} alt={g.caption} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: g.focus }} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-20 font-serif text-2xl italic md:text-3xl">{g.caption}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center font-hand text-xl text-gold">poori dekhne ke liye photo pe tap karo</p>
      <Modal open={!!view} onClose={() => setView(null)}>
        {view && <><img src={src(view.photo)} alt={view.caption} className="max-h-[60svh] w-full object-contain" /><p className="mt-3 text-center font-hand text-2xl">{view.caption}</p></>}
      </Modal>
    </Section>
  )
}
