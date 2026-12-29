import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, delay }}>{children}</motion.div>
}
export function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-5xl scroll-mt-6 px-5 py-20">
      <Reveal className="mb-10 text-center">
        <p className="font-hand text-2xl text-gold">{kicker}</p>
        <h2 className="mx-auto max-w-2xl font-serif text-4xl leading-tight font-semibold md:text-5xl">{title}</h2>
        <p aria-hidden className="mt-3 text-gold/60">✦ ❄ ✦</p>
      </Reveal>
      {children}
    </section>
  )
}
export function Modal({ open, onClose, children, labelledBy }) {
  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open, onClose])
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby={labelledBy} className="paper relative max-h-[85svh] w-full max-w-md overflow-y-auto rounded-2xl p-7 pt-12" initial={{ scale: 0.8, rotateX: -30 }} animate={{ scale: 1, rotateX: 0 }} exit={{ scale: 0.85 }} onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={onClose} className="absolute top-2 right-2 grid h-11 w-11 place-items-center rounded-full hover:bg-black/5"><X size={20} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>, document.body)
}
export function Burst({ items = ['✨', '❤️', '⭐'], count = 24 }) {
  return (
    <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-10">
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2, r = 80 + (i % 4) * 30
        return <motion.span key={i} className="absolute text-gold" initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }} animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r - 30, opacity: 0, scale: 1.2 }} transition={{ duration: 1.6, ease: 'easeOut' }}>{items[i % items.length]}</motion.span>
      })}
    </div>
  )
}
export const src = (name, sm) => `photos/${name}${sm ? '-sm' : ''}.webp`
