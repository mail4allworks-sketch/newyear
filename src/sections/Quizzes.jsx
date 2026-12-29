import QuizEngine from '../games/QuizEngine'
import { Section } from '../components/ui'
import { config } from '../data/config'
export function UsQuiz() {
  const z = config.quiz
  return <Section id="quiz" kicker="chhota sa test" title={z.title}><QuizEngine items={z.questions} result={() => z.results} /></Section>
}
export function MemoryGame() {
  return (
    <Section id="memory" kicker="yaad hai?" title="Hamari Yaad Pehchano">
      <QuizEngine items={config.memories} result={(s, n) => [`${s} / ${n}`, s === n ? 'Perfect! Tumhe sab utna hi yaad hai jitna mujhe. ❤️' : s >= n / 2 ? 'Bas thoda sa! Practice ke liye aur yaadein banani padengi. ❤️' : 'Saath me sab dobara jeene ka achha bahana mil gaya. ❤️']} />
    </Section>
  )
}
