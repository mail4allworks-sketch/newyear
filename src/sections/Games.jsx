import { useState } from 'react'
import { Section } from '../components/ui'
import QuizEngine from '../games/QuizEngine'
import CatchGame from '../games/CatchGame'
import { Fortune, Gifts, Hug, Likely, WishJar } from '../games/Extras'
import { config } from '../data/config'
const love = config.loveQuiz.map((x) => ({ q: x.q, options: x.o.map((o) => o[0]), points: x.o.map((o) => o[1]), reactions: ['Waah, badhiya 😌', 'Interesting choice 🤭', 'Record me likh liya 📝'] }))
const loveResult = (s, n) => { const pct = Math.round(70 + (s / (n * 3)) * 30); return [`${pct}% compatible 💞`, pct >= 95 ? 'Itna perfect? Cheating toh nahi ki?' : 'Baaki percent hamari cute ladaiyon ke liye.'] }
const tabs = [
  ['Kaun zyada?', <Likely />], ['Love quiz', <QuizEngine items={love} result={loveResult} />], ['Pyaar pakdo', <CatchGame />], ['Gift chuno', <Gifts />], ['Jadoo ki jhappi', <Hug />], ['Fortune 2027', <Fortune />], ['Wish jar', <WishJar />],
]
export default function Games() {
  const [t, setT] = useState(0)
  return (
    <Section id="games" kicker="ab tumhari baari" title="Fun Couple Games">
      <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist">
        {tabs.map(([n], i) => <button key={n} role="tab" aria-selected={t === i} onClick={() => setT(i)} className={`min-h-11 rounded-full border border-gold/40 px-4 text-sm ${t === i ? 'bg-gold font-semibold text-ink' : ''}`}>{n}</button>)}
      </div>
      <div className={t === 1 ? '' : 'glass mx-auto max-w-lg rounded-3xl p-5'}>{tabs[t][1]}</div>
    </Section>
  )
}
