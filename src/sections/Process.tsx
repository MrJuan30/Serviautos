import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PROCESS_STEPS } from "@/lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current!
      const amount = () => track.scrollWidth - window.innerWidth

      const tween = gsap.to(track, {
        x: () => -amount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${amount()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
          },
        },
      })

      // subtle parallax inside each image
      gsap.utils.toArray<HTMLElement>(".process-img").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7, scale: 1.15 },
          {
            xPercent: 7,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        )
      })

      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── Desktop: GSAP horizontal pin-scroll (md+) ── */}
      <section
        ref={sectionRef}
        id="proceso"
        className="relative hidden md:block h-[100svh] overflow-hidden bg-deep"
      >
        <div className="flex h-full flex-col justify-center">
          <div ref={headRef} className="mx-auto w-full max-w-7xl px-5 pt-20 sm:pt-24 md:px-8">
            <span className="kicker">Cómo trabajamos</span>
            <div className="mt-4 flex flex-col sm:flex-row flex-wrap items-start sm:items-end justify-between gap-4 sm:gap-6">
              <h2 className="font-display text-4xl sm:text-5xl leading-none tracking-wide text-ice md:text-7xl">
                El ritual de la <span className="text-gradient animate-shine">perfección</span>
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-mist">
                Cinco etapas, cero atajos. Desliza para recorrer el camino que hace tu auto dentro del taller.
              </p>
            </div>
          </div>

          <div ref={trackRef} className="mt-10 flex w-max items-stretch gap-6 px-5 md:mt-14 md:gap-10 md:px-8">
            {PROCESS_STEPS.map((step, i) => (
              <article
                key={step.num}
                className="group relative flex w-[88vw] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/8 bg-surface xs:w-[82vw] sm:w-[66vw] md:w-[50vw] lg:w-[40vw] xl:w-[34vw]"
              >
                <div className="relative h-[38svh] min-h-[220px] overflow-hidden md:h-[42svh]">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    decoding="async"
                    className="process-img h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  <span className="absolute right-5 top-4 font-display text-7xl leading-none text-white/15 md:text-8xl">
                    {step.num}
                  </span>
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-abyss/40 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ice backdrop-blur-lg">
                    Paso {i + 1} de {PROCESS_STEPS.length}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-teal-soft">{step.subtitle}</span>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl tracking-wider text-ice md:text-5xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{step.description}</p>
                  <div className="mt-auto pt-6">
                    <div className="hairline" />
                    <div className="mt-4 flex items-center gap-2">
                      {PROCESS_STEPS.map((_, d) => (
                        <span
                          key={d}
                          className={`h-1 rounded-full transition-all duration-500 ${
                            d === i ? "w-8 bg-teal" : "w-3 bg-white/15"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* End card */}
            <div className="flex w-[80vw] shrink-0 flex-col items-start justify-center rounded-3xl sm:w-[60vw] md:w-[38vw]">
              <span className="font-display text-5xl sm:text-6xl leading-[0.95] tracking-wide text-outline md:text-8xl">
                Tu auto,
                <br />
                renacido.
              </span>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
                Así de simple. Así de riguroso. Agenda tu valoración y comienza el ritual.
              </p>
            </div>
          </div>

          {/* Progress line */}
          <div className="mx-auto mt-10 w-full max-w-7xl px-5 md:px-8">
            <div className="h-px w-full bg-white/10">
              <div ref={progressRef} className="h-px origin-left scale-x-0 bg-gradient-to-r from-teal to-teal-soft shadow-glow" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Mobile: vertical card stack (hidden on md+) ── */}
      <section id="proceso" className="relative block md:hidden overflow-hidden bg-deep py-14 px-5">
        <span className="kicker">Cómo trabajamos</span>
        <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-ice">
          El ritual de la <span className="text-gradient animate-shine">perfección</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          Cinco etapas, cero atajos.
        </p>
        <div className="mt-8 flex flex-col gap-5">
          {PROCESS_STEPS.map((step, i) => (
            <article
              key={step.num}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                <span className="absolute right-5 top-4 font-display text-6xl leading-none text-white/15">
                  {step.num}
                </span>
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-abyss/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ice backdrop-blur-lg">
                  Paso {i + 1} de {PROCESS_STEPS.length}
                </span>
              </div>
              <div className="flex flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-teal-soft">{step.subtitle}</span>
                <h3 className="mt-1.5 font-display text-3xl tracking-wider text-ice">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
