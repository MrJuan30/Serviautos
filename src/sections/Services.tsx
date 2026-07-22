import { useRef, type MouseEvent } from "react"
import {
  Hammer, SprayCan, RefreshCcw, Sparkles, Shield, Gem, ClipboardCheck, ArrowUpRight,
  type LucideIcon,
} from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { SERVICES } from "@/lib/data"
import { scrollToSection } from "@/hooks/useLenis"

const ICONS: Record<string, LucideIcon> = {
  Hammer, SprayCan, RefreshCcw, Sparkles, Shield, Gem, ClipboardCheck,
}

function ServiceCard({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const Icon = ICONS[service.icon] ?? Sparkles

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || window.matchMedia("(pointer: coarse)").matches) return
    const rect = el.getBoundingClientRect()
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = "transform 0.7s cubic-bezier(0.22,1,0.36,1)"
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)"
    setTimeout(() => el && (el.style.transition = ""), 700)
  }

  const wide = index === 1 || index === 2

  return (
    <FadeUp delay={(index % 3) * 0.08} className={wide ? "md:col-span-2 lg:col-span-2 h-full" : "h-full"}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-surface to-deep p-8 transition-colors duration-500 will-change-transform hover:border-teal/35"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* spotlight following cursor */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(15,174,154,0.12), transparent 65%)",
          }}
        />
        <div className="flex items-start justify-between">
          <span className="font-display text-sm tracking-[0.25em] text-teal/70">{service.tag}</span>
          <ArrowUpRight className="h-5 w-5 text-mist opacity-0 transition-all duration-400 group-hover:translate-x-1 group-hover:text-teal-soft group-hover:opacity-100" />
        </div>

        <div className="mt-8 mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-teal/25 bg-teal/10 text-teal-soft transition-all duration-500 group-hover:rotate-6 group-hover:bg-teal group-hover:text-abyss group-hover:shadow-glow">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-ice md:text-4xl">{service.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{service.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {service.points.map((pt) => (
            <li
              key={pt}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ice/70 transition-colors duration-300 group-hover:border-teal/25"
            >
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </FadeUp>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-12 sm:py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.04] blur-[140px]"
        style={{ background: "radial-gradient(ellipse, #0fae9a, transparent 65%)" }}
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            kicker="Servicios"
            title="Todo lo que tu auto"
            accent="necesita brillar"
            description="Siete especialidades, un mismo estándar: el de un concesionario de lujo. Cada servicio incluye diagnóstico, presupuesto transparente y garantía escrita."
          />
          <FadeUp delay={0.3}>
            <button
              onClick={() => scrollToSection("#agenda")}
              className="group flex w-full sm:w-auto shrink-0 items-center justify-center gap-3 rounded-full border border-white/12 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ice transition-all duration-300 hover:border-teal-soft/60 hover:bg-teal/10"
            >
              Cotizar mi servicio
              <ArrowUpRight className="h-4 w-4 text-teal-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </FadeUp>
        </div>

        <div className="mt-10 sm:mt-14 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
