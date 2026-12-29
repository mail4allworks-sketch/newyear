import { useEffect, useState } from 'react'
import { Camera, Check, Coffee, Compass, Map, Sparkles, Star, TreePine } from 'lucide-react'
import { Reveal, Section } from '../components/ui'
import { sfx } from '../lib/sound'
import { config } from '../data/config'
const icons = { map: Map, coffee: Coffee, compass: Compass, tree: TreePine, camera: Camera, star: Star, sparkles: Sparkles }
export default function Dreams() {
  const [done, setDone] = useState(() => { try { return JSON.parse(localStorage.getItem('dreams')) || {} } catch { return {} } })
  useEffect(() => { try { localStorage.setItem('dreams', JSON.stringify(done)) } catch { /* private mode */ } }, [done])
  return (
    <Section id="future" kicker="hazaaron chhote sapne" title={config.futureTitle}>
      <Reveal className="mx-auto mb-10 max-w-md">
        <figure className="paper rounded-md p-3">
          <img src="photos/future.webp" alt="A picture of a couple holding hands at sunset with our future written in the sky" loading="lazy" className="w-full" />
          <figcaption className="mt-2 text-center font-hand text-2xl">{config.futureCaption}</figcaption>
        </figure>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {config.dreams.map((d, i) => {
          const Icon = icons[d.icon] ?? Sparkles
          return (
            <Reveal key={d.title} delay={(i % 3) * 0.1}>
              <div className="paper relative h-full rounded-2xl p-5" style={{ rotate: i % 2 ? '1deg' : '-1deg' }}>
                <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-gold/60" />
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-indigo2 text-gold ring-4 ring-gold/40"><Icon size={34} strokeWidth={1.4} /></div>
                <h3 className="my-3 text-center font-serif text-2xl font-semibold text-wine">{d.title}</h3>
                {d.items.map((t) => (
                  <label key={t} className="flex min-h-11 cursor-pointer items-center gap-3">
                    <input type="checkbox" className="peer sr-only" checked={!!done[t]} onChange={() => { sfx('pop'); setDone({ ...done, [t]: !done[t] }) }} />
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-wine peer-checked:bg-wine peer-focus-visible:ring-2 peer-focus-visible:ring-gold">{done[t] && <Check size={16} className="text-cream" />}</span>
                    <span className="font-hand text-xl leading-tight">{t}</span>
                  </label>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
