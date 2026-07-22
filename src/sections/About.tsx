import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Award, Wrench, ShieldCheck, Clock } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp, ImageReveal, SplitReveal } from "@/components/Reveal"

const PILLARS = [
  { icon: Award, title: "Obsesión por el detalle", text: "Cada vehículo se inspecciona bajo luz crítica antes de entregarse." },
  { icon: Wrench, title: "Maestros certificados", text: "Técnicos con formación en pintura OEM y restauración de alto nivel." },
  { icon: ShieldCheck, title: "Garantía escrita", text: "12 meses en pintura y hasta 5 años en recubrimientos cerámicos." },
  { icon: Clock, title: "Entregas puntuales", text: "Fechas reales desde la valoración. Tu tiempo también es sagrado." },
]

const STATS = [
  { value: "15+", label: "Años de trayectoria" },
  { value: "4.200+", label: "Vehículos entregados" },
  { value: "5.0★", label: "Calificación perfecta" },
  { value: "300+", label: "Reseñas verificadas" },
]

export default function About() {
  const imgWrapRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imgWrapRef, offset: ["start end", "end start"] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <section id="nosotros" className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-10 md:pb-20 md:pt-14">
      {/* Ghost typography */}
      <div aria-hidden className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[22vw] leading-none text-white/[0.05]">
        職人
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Text column */}
          <div className="flex flex-col justify-center">
            <SectionHeading
              kicker="Quiénes somos"
              title="Artesanos del"
              accent="metal y el color"
              description="En Serviautos L.D no reparamos carros: restauramos la relación entre tú y tu máquina. Somos un taller de latonería y pintura en Bogotá con disciplina japonesa, tecnología de cabina europea y una sola regla — nada sale de aquí hasta estar perfecto."
            />

            <FadeUp delay={0.3} className="mt-6 sm:mt-10">
              <blockquote className="border-l-2 border-teal pl-4 sm:pl-6 font-display text-lg sm:text-2xl leading-snug tracking-wide text-ice/90 md:text-3xl">
                "La perfección no es un detalle más.
                <span className="text-teal-soft"> Es el punto de partida."</span>
              </blockquote>
            </FadeUp>

            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8">
              {STATS.map((s, i) => (
                <FadeUp key={s.label} delay={0.1 + i * 0.08} className="h-full">
                  <div className="flex h-full flex-col gap-1 bg-deep p-4 sm:p-6 transition-colors duration-500 hover:bg-surface">
                    <span className="font-display text-3xl sm:text-4xl text-teal-soft md:text-5xl">{s.value}</span>
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-mist">{s.label}</span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Image column */}
          <div ref={imgWrapRef} className="relative">
            <div className="sticky top-24">
              <ImageReveal
                src="/images/bmw-m4-garage.jpg"
                alt="BMW M4 blanco dentro del taller Serviautos L.D"
                className="aspect-[4/3] rounded-2xl"
                imgClassName="scale-105"
              />
              <motion.div
                style={{ y: parallaxY }}
                className="absolute -bottom-6 left-2 w-28 overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] xs:left-0 xs:w-36 sm:-left-6 sm:w-52 md:-left-10 md:w-64"
              >
                <img
                  src="/images/bmw-m4-gasstation.jpg"
                  alt="BMW M4 negro de noche bajo luces de neón"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </motion.div>

              <FadeUp delay={0.5} className="absolute right-1 top-4 xs:right-0 sm:-right-3 md:-right-6">
                <div className="glass rounded-2xl px-4 py-3 sm:px-5 sm:py-4 text-center shadow-glow">
                  <div className="font-display text-3xl sm:text-4xl text-teal-soft">100%</div>
                  <div className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-mist">
                    Acabado
                    <br />
                    garantizado
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-12 sm:mt-20 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.09} className="h-full">
              <div className="group card-sheen relative h-full overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-surface to-deep p-7 transition-all duration-500 hover:-translate-y-2 hover:border-teal/30 hover:shadow-glow">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-teal/25 bg-teal/10 text-teal-soft transition-all duration-500 group-hover:scale-110 group-hover:bg-teal group-hover:text-abyss">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl tracking-wider text-ice">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{p.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        <div className="mt-12 sm:mt-24 text-center md:mt-32">
          <SplitReveal
            text="Donde la máquina vuelve a nacer"
            className="font-display text-2xl sm:text-4xl tracking-wide text-ice/85 md:text-6xl"
          />
          <div className="hairline mx-auto mt-10 w-2/3" />
        </div>
      </div>
    </section>
  )
}
