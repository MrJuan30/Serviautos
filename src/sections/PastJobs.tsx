import { useCallback, useRef, useState, type PointerEvent } from "react"
import { ChevronsLeftRight, CalendarDays, Wrench, Hash, BadgeCheck, LoaderCircle } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { JOBS, type Job } from "@/lib/data"

function BeforeAfter({ before, after, vehicle }: { before: string; after: string; vehicle: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const update = useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const p = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(96, Math.max(4, p)))
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    update(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) update(e.clientX)
  }
  const stop = () => { dragging.current = false }

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onPointerLeave={stop}
      className="group/slider relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden"
      role="slider"
      aria-label={`Comparador antes y después — ${vehicle}`}
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5))
        if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5))
      }}
    >
      {/* After (base) */}
      <img src={after} alt={`${vehicle} — después`} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img
          src={before}
          alt={`${vehicle} — antes`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover saturate-[0.75]"
        />
        <div className="absolute inset-0 bg-abyss/15" />
      </div>

      {/* Labels */}
      <span className="absolute left-4 top-4 rounded-full bg-abyss/60 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ice backdrop-blur-lg">
        Antes
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-teal/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-abyss backdrop-blur-lg">
        Después
      </span>

      {/* Handle */}
      <div className="absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-teal-soft via-white to-teal-soft shadow-[0_0_16px_rgba(67,212,199,0.7)]" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-teal-soft" />
            <span className="relative grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-abyss/55 backdrop-blur-xl transition-transform duration-300 group-hover/slider:scale-110">
              <ChevronsLeftRight className="h-5 w-5 text-teal-soft" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const done = job.status === "Entregado"
  return (
    <FadeUp delay={index * 0.1} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface transition-all duration-500 hover:-translate-y-2 hover:border-teal/30 hover:shadow-[0_30px_70px_-25px_rgba(0,0,0,0.85)]">
        {/* Card header — Instagram admin style */}
        <div className="flex items-center justify-between border-b border-white/6 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-teal to-teal-soft font-display text-sm text-abyss">
              LD
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-ice">{job.vehicle}</div>
              <div className="flex items-center gap-1.5 text-[11px] text-mist">
                <Hash className="h-3 w-3" /> {job.id} · {job.plate}
              </div>
            </div>
          </div>
          <span
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ${
              done ? "bg-teal/15 text-teal-soft" : "bg-white/8 text-ice/80"
            }`}
          >
            {done ? <BadgeCheck className="h-3.5 w-3.5" /> : <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
            {job.status}
          </span>
        </div>

        <BeforeAfter before={job.before} after={job.after} vehicle={job.vehicle} />

        <div className="flex flex-1 flex-col gap-3.5 p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-soft">
              <Wrench className="h-3.5 w-3.5" /> {job.service}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-mist">
              <CalendarDays className="h-3.5 w-3.5" /> {job.date}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-mist">{job.description}</p>
        </div>
      </article>
    </FadeUp>
  )
}

export default function PastJobs() {
  return (
    <section id="trabajos" className="relative py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Registro del taller"
          title="Trabajos recientes"
          accent="antes / después"
          description="Arrastra el control sobre cada imagen y comprueba la diferencia. Así documentamos cada proyecto que pasa por nuestras manos."
        />
        <div className="mt-10 sm:mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {JOBS.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
