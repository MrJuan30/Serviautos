import { Star, Quote } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { TESTIMONIALS } from "@/lib/data"

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <article className="glass card-sheen relative w-[270px] shrink-0 rounded-2xl p-5 sm:p-7 transition-transform duration-500 hover:-translate-y-1.5 xs:w-[310px] sm:w-[400px]">
      <Quote className="absolute right-6 top-6 h-8 w-8 text-teal/20" fill="currentColor" />
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-teal text-teal" />
        ))}
      </div>
      <p className="mt-5 min-h-[96px] text-sm leading-relaxed text-ice/85">“{t.text}”</p>
      <div className="mt-6 flex items-center gap-3.5 border-t border-white/8 pt-5">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-teal to-teal-soft font-display text-base text-abyss">
          {t.initials}
        </span>
        <div className="leading-tight">
          <div className="text-sm font-bold text-ice">{t.name}</div>
          <div className="text-xs text-mist">{t.vehicle}</div>
        </div>
      </div>
    </article>
  )
}

export default function Testimonials() {
  const rowA = TESTIMONIALS.slice(0, 3)
  const rowB = TESTIMONIALS.slice(3)

  return (
    <section id="testimonios" className="relative overflow-hidden py-16 sm:py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-8%] top-0 h-[420px] w-[520px] rounded-full opacity-[0.05] blur-[120px]"
        style={{ background: "radial-gradient(ellipse, #43d4c7, transparent 65%)" }}
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Testimonios"
          title="300+ clientes,"
          accent="una sola calificación"
          description="5.0 estrellas en Google. No lo decimos nosotros — lo dicen quienes ya recuperaron su auto."
          align="center"
        />
      </div>

      <FadeUp delay={0.2} className="mt-12 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex overflow-hidden">
          <div className="flex w-max gap-5 pr-5 animate-marquee hover:[animation-play-state:paused]">
            {[...rowA, ...rowA, ...rowA, ...rowA].map((t, i) => (
              <TestimonialCard key={`a-${i}`} t={t} />
            ))}
          </div>
        </div>
        <div className="flex overflow-hidden">
          <div className="flex w-max gap-5 pr-5 animate-marquee-reverse hover:[animation-play-state:paused]">
            {[...rowB, ...rowB, ...rowB, ...rowB].map((t, i) => (
              <TestimonialCard key={`b-${i}`} t={t} />
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
