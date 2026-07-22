import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { CalendarCheck, Phone } from "lucide-react"
import { SplitReveal, FadeUp } from "@/components/Reveal"
import MagneticButton from "@/components/MagneticButton"
import { scrollToSection } from "@/hooks/useLenis"
import { BUSINESS } from "@/lib/data"

export default function CTA() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.05, 1.18])

  return (
    <section ref={ref} className="relative overflow-hidden py-16 sm:py-24 md:py-40">
      {/* Background with scroll zoom + parallax */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <img
          src="/images/porsche-garage-minimal.jpg"
          alt="Porsche en un garaje minimalista e iluminado"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-abyss/72" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss via-transparent to-abyss" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[46vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[110px]"
        style={{ background: "radial-gradient(ellipse, rgba(15,174,154,0.5), transparent 65%)" }}
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center md:px-8">
        <FadeUp>
          <span className="kicker justify-center">Tu auto lo merece</span>
        </FadeUp>

        <h2 className="mt-6 font-display text-[clamp(2.4rem,8.5vw,7.5rem)] leading-[0.92] tracking-wide text-ice">
          <SplitReveal text="La perfección" />
          <br />
          <SplitReveal text="te está esperando." className="text-gradient animate-shine" delay={0.18} />
        </h2>

        <FadeUp delay={0.3} className="mt-8 max-w-xl text-base leading-relaxed text-mist md:text-lg">
          Agenda hoy tu valoración y descubre por qué más de 300 conductores en Bogotá
          nos califican con cinco estrellas. Tu máquina volverá a brillar.
        </FadeUp>

        <FadeUp delay={0.42} className="mt-9 sm:mt-11 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <MagneticButton>
            <button
              onClick={() => scrollToSection("#agenda")}
              className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-teal to-teal-soft px-7 sm:px-9 py-4 sm:py-4.5 text-sm font-bold uppercase tracking-[0.14em] text-abyss shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-110"
            >
              <CalendarCheck className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-rotate-6" />
              Agendar valoración
            </button>
          </MagneticButton>
          <MagneticButton>
            <a
              href={BUSINESS.phoneHref}
              className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-white/20 bg-abyss/30 px-7 sm:px-9 py-4 sm:py-4.5 text-sm font-bold uppercase tracking-[0.14em] text-ice backdrop-blur-xl transition-all duration-300 hover:border-teal-soft/60 hover:bg-abyss/50"
            >
              <Phone className="h-4.5 w-4.5 text-teal-soft" />
              {BUSINESS.phone}
            </a>
          </MagneticButton>
        </FadeUp>
      </div>
    </section>
  )
}
