import { useState } from 'react'
import { Gamepad2, Gift, Images, Mail, Music, Pause, Volume2, VolumeX } from 'lucide-react'
import { setMuted, startMusic, stopMusic } from '../lib/sound'
import { config } from '../data/config'
const links = [['world', Images, 'Photos'], ['confessions', Mail, 'Chitthi'], ['games', Gamepad2, 'Games'], ['surprise', Gift, 'Surprise']]
const round = 'glass grid h-11 w-11 place-items-center rounded-full !bg-night/80 text-gold'
export default function Controls() {
  const [playing, setPlaying] = useState(false)
  const [mute, setMute] = useState(false)
  return (
    <>
      <div className="fixed top-3 right-3 z-40 flex gap-2">
        <button className={round} aria-label={playing ? 'Stop music' : 'Play music'} onClick={() => { playing ? stopMusic() : startMusic(config.musicSrc); setPlaying(!playing) }}>{playing ? <Pause size={18} /> : <Music size={18} />}</button>
        <button className={round} aria-label={mute ? 'Unmute' : 'Mute'} onClick={() => { setMuted(!mute); setMute(!mute) }}>{mute ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
      </div>
      <nav className="glass fixed bottom-[max(.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full !bg-night/85 p-1.5">
        {links.map(([id, Icon, label]) => <a key={id} href={`#${id}`} className="flex min-h-12 w-[4.5rem] flex-col items-center justify-center rounded-full text-[11px] hover:bg-gold/20"><Icon size={18} className="text-gold" />{label}</a>)}
      </nav>
    </>
  )
}
