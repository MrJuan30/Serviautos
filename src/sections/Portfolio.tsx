import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Expand, ArrowUpRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/data"
import { scrollToSection } from "@/hooks/useLenis"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Portfolio() {
  const [filter, setFilter] = useState("Todos")
  const [lightbox, setLightbox] = useState<(typeof PORTFOLIO)[number] | null>(null)

  const items = filter === "Todos" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === filter)

  return (
    <section id="portafolio" className="relative py-16 sm:py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -left-10 top-40 select-none font-display text-[20vw] leading-none text-white/[0.025]">
        完璧
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Portafolio"
          title="Trabajos que hablan"
          accent="por sí solos"
          description="Una selección de proyectos reales del taller. Cada imagen es una historia de metal, paciencia y color devuelto a la vida."
          align="center"
        />

        {/* Filters */}
        <FadeUp delay={0.2} className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-2">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active ? "text-abyss" : "border border-white/10 text-mist hover:border-teal/40 hover:text-ice"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-teal to-teal-soft shadow-glow"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </FadeUp>

        {/* Masonry */}
        <motion.div layout className="mt-10 sm:mt-14 columns-1 gap-4 sm:gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.figure
                layout
                key={item.src}
                initial={{ opacity: 0, y: 46, scale: 0.96, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
                transition={{ duration: 0.7, ease: EASE }}
                className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-white/8 bg-surface"
              >
                <button
                  onClick={() => setLightbox(item)}
                  className="block w-full cursor-pointer text-left"
                  aria-label={`Ampliar ${item.title}`}
                >
                  <div className={`relative overflow-hidden ${item.height}`}>
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-1100 ease-premium group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
                    <div className="absolute inset-0 grid place-items-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <span className="grid h-14 w-14 scale-75 place-items-center rounded-full border border-white/25 bg-abyss/40 backdrop-blur-xl transition-transform duration-500 group-hover:scale-100">
                        <Expand className="h-5 w-5 text-teal-soft" />
                      </span>
                    </div>
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-teal-soft">{item.category}</span>
                      <h3 className="mt-1 font-display text-xl leading-tight tracking-wider text-ice">{item.title}</h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-teal-soft opacity-0 transition-all duration-500 group-hover:opacity-100" />
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        <FadeUp className="mt-12 text-center">
          <button
            onClick={() => scrollToSection("#trabajos")}
            className="group inline-flex items-center gap-3 rounded-full border border-white/12 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ice transition-all duration-300 hover:border-teal-soft/60 hover:bg-teal/10"
          >
            Ver trabajos recientes del taller
            <ArrowUpRight className="h-4 w-4 text-teal-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </FadeUp>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[95] grid place-items-center bg-abyss/92 p-5 backdrop-blur-xl"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40, filter: "blur(10px)" }}
              animate={{ scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ scale: 0.92, y: 30, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative max-h-[95vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/12"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.title} className="max-h-[70vh] w-full object-cover" />
              <div className="flex items-center justify-between gap-4 bg-surface px-6 py-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-teal-soft">{lightbox.category}</span>
                  <h3 className="font-display text-xl tracking-wider text-ice">{lightbox.title}</h3>
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-ice transition-colors hover:border-teal-soft/60 hover:text-teal-soft"
                  aria-label="Cerrar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
