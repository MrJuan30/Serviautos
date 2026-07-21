import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => {
          setGone(true)
          onDone()
        }, 250)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-abyss"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-teal to-teal-soft font-display text-2xl text-abyss shadow-glow">
                LD
              </span>
              <div className="leading-none">
                <div className="font-display text-3xl tracking-[0.2em] text-ice">SERVIAUTOS</div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] text-teal-soft">
                  Latonería · Pintura · Bogotá
                </div>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-0 right-0 px-8 md:px-14">
            <div className="flex items-end justify-between">
              <span className="text-[10px] uppercase tracking-[0.35em] text-mist">Cargando experiencia</span>
              <span className="font-display text-6xl leading-none text-ice/90 md:text-8xl">{count}</span>
            </div>
            <div className="mt-4 h-px w-full bg-white/10">
              <motion.div
                className="h-px bg-gradient-to-r from-teal to-teal-soft shadow-glow"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
