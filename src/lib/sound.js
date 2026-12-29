// All sounds are synthesised in the browser: no audio files, no licences.
let ctx, musicTimer, audioEl, step = 0, muted = false
const ac = () => { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx }
function tone(f, at, dur, vol = 0.08, type = 'sine') {
  const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05)
}
const FX = { open: [523, 659, 784, 1047], paper: [660, 880], win: [523, 659, 784, 1047, 1319], pop: [880], no: [300, 240] }
export function sfx(name) { if (muted) return; try { FX[name].forEach((f, i) => tone(f, i * 0.09, 0.45)) } catch { /* audio unavailable */ } }
export function setMuted(m) { muted = m; if (audioEl) audioEl.muted = m }
// Original gentle music-box loop (C - Am - F - G)
const N = { C: 261.6, D: 293.7, E: 329.6, F: 349.2, G: 392, A: 440, B: 493.9, c: 523.3, d: 587.3, e: 659.3, g: 784 }
const MEL = 'e c G c e g e - c A E A c e c - A F c F A d c - B G d G B d g -'.split(' ')
export function startMusic(src) {
  stopMusic()
  if (src) { audioEl = new Audio(src); audioEl.loop = true; audioEl.volume = 0.5; audioEl.muted = muted; audioEl.play().catch(() => {}); return }
  ac()
  musicTimer = setInterval(() => {
    const n = MEL[step % MEL.length]
    if (!muted && n !== '-') tone(N[n] * 2, 0, 1.4, 0.035, 'triangle')
    if (!muted && step % 8 === 0) tone([N.C, N.A / 2, N.F / 2, N.G / 2][(step / 8) % 4], 0, 3, 0.05)
    step++
  }, 380)
}
export function stopMusic() { clearInterval(musicTimer); audioEl?.pause(); audioEl = null }
