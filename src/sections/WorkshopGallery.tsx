import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { WORKSHOP_SLIDES } from "@/lib/data"

gsap.registerPlugin(ScrollTrigger)

export default function WorkshopGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const ghostRef = useRef<HTMLDivElement>(null)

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
          end: () => `+=${amount() * 1.1}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // inner parallax on each photo
      gsap.utils.toArray<HTMLElement>(".ws-img").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -9, scale: 1.22 },
          {
            xPercent: 9,
            scale: 1.22,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement as HTMLElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        )
      })

      // ghost word drifts opposite
      gsap.to(ghostRef.current, {
        xPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${amount()}`,
          scrub: 1.4,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── Desktop: GSAP horizontal pin-scroll (md+) ── */}
      <section ref={sectionRef} id="galeria" className="relative hidden md:block h-[100svh] overflow-hidden bg-deep">
      {/* ghost background word */}
      <div
        ref={ghostRef}
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 select-none whitespace-nowrap font-display text-[26vw] leading-none text-white/[0.05]"
      >
        TALLER — 工房 — TALLER — 工房
      </div>

      <div className="absolute left-0 right-0 top-0 z-10 mx-auto max-w-7xl px-5 pt-20 sm:pt-24 md:px-8">
        <span className="kicker">Galería del taller</span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-none tracking-wide text-ice md:text-7xl">
          Dentro de la <span className="text-gradient animate-shine">cabina</span>
        </h2>
      </div>

      <div className="flex h-full items-center pt-16">
        <div ref={trackRef} className="flex w-max items-center gap-6 px-5 md:gap-8 md:px-8">
          {WORKSHOP_SLIDES.map((slide, i) => (
            <figure
              key={slide.title}
              className={`group relative shrink-0 overflow-hidden rounded-3xl border border-white/8 ${
                i % 2 === 0 ? "h-[52svh] w-[78vw] sm:w-[54vw] lg:w-[38vw]" : "h-[62svh] w-[78vw] sm:w-[54vw] lg:w-[42vw]"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.title}
                loading="lazy"
                decoding="async"
                className="ws-img h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/10 to-transparent" />
              <span className="absolute right-6 top-5 font-display text-6xl leading-none text-white/12">
                {String(i + 1).padStart(2, "0")}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-teal-soft">
                  {slide.caption}
                </span>
                <h3 className="mt-2 font-display text-3xl tracking-wider text-ice md:text-4xl">{slide.title}</h3>
              </figcaption>
            </figure>
          ))}

          <div className="flex h-[40svh] w-[60vw] shrink-0 flex-col items-start justify-center md:w-[28vw]">
            <span className="font-display text-5xl leading-tight tracking-wide text-outline md:text-7xl">
              Precisión
              <br />
              en cada
              <br />
              rincón.
            </span>
          </div>
        </div>
      </div>
      </section>

      {/* ── Mobile: vertical photo grid (hidden on md+) ── */}
      <section id="galeria" className="relative block md:hidden overflow-hidden bg-deep py-14 px-5">
        <span className="kicker">Galería del taller</span>
        <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-ice">
          Dentro de la <span className="text-gradient animate-shine">cabina</span>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 xs:grid-cols-2">
          {WORKSHOP_SLIDES.map((slide, i) => (
            <figure
              key={slide.title}
              className="group relative overflow-hidden rounded-2xl border border-white/8"
            >
              <div className={`relative overflow-hidden ${i % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
                <img
                  src={slide.src}
                  alt={slide.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/10 to-transparent" />
                <span className="absolute right-4 top-4 font-display text-5xl leading-none text-white/12">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-teal-soft">
                  {slide.caption}
                </span>
                <h3 className="mt-1.5 font-display text-2xl tracking-wider text-ice">{slide.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
