import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { COUNTERS } from "@/lib/data"

function Counter({ value, suffix, label, index }: { value: number; suffix: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15% 0px" })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const dur = 1900
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 4)
      setDisplay(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    const timeout = setTimeout(() => {
      raf = requestAnimationFrame(tick)
    }, index * 140)
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(raf)
    }
  }, [inView, value, index])

  return (
    <div ref={ref} className="group relative flex flex-col items-center gap-1.5 sm:gap-3 py-6 sm:py-10 text-center px-2">
      <span className="font-display text-4xl sm:text-6xl md:text-7xl leading-none tracking-wide text-ice transition-colors duration-500 group-hover:text-teal-soft">
        {display.toLocaleString("es-CO")}
        <span className="text-teal-soft">{suffix}</span>
      </span>
      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-mist">{label}</span>
      <span className="h-px w-8 sm:w-10 bg-gradient-to-r from-transparent via-teal to-transparent opacity-60 transition-all duration-500 group-hover:w-20 group-hover:opacity-100" />
    </div>
  )
}

export default function Numbers() {
  return (
    <section className="relative border-y border-white/6 bg-deep/60">
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/6 lg:grid-cols-4">
        {COUNTERS.map((c, i) => (
          <Counter key={c.label} value={c.value} suffix={c.suffix} label={c.label} index={i} />
        ))}
      </div>
    </section>
  )
}
