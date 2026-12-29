import { Reveal, Section, src } from '../components/ui'
import { config } from '../data/config'
export default function Timeline() {
  return (
    <Section id="timeline" kicker="ab tak, aur aage" title="Hamari Kahani">
      <ol className="relative mx-auto max-w-xl border-l border-gold/40 pl-7">
        {config.timeline.map((e) => (
          <li key={e.title} className="relative mb-7">
            <span aria-hidden className="absolute top-4 -left-[39px] text-xl text-gold">★</span>
            <Reveal>
              <div className={`rounded-2xl p-5 ${e.text ? 'glass' : 'border border-dashed border-gold/40'}`}>
                {e.date && <p className="text-sm text-gold">{e.date}</p>}
                <h3 className="font-serif text-2xl">{e.title}</h3>
                <p className="font-hand text-xl opacity-90">{e.text || 'Ye panna hum saath me likhenge ✍️'}</p>
                {e.photo && <img src={src(e.photo, true)} alt={e.title} loading="lazy" className="mt-3 h-44 w-36 rounded-lg border-4 border-cream object-cover" />}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
