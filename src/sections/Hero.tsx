import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion"
import { ArrowDown, CalendarCheck, Eye, Star, MapPin, Play } from "lucide-react"
import { HERO_STATS, BUSINESS } from "@/lib/data"
import { scrollToSection } from "@/hooks/useLenis"
import MagneticButton from "@/components/MagneticButton"

const VIDEO_SRC = "https://res.cloudinary.com/ofs4yolh/video/upload/q_auto/BMW_Video_ku7o0b.mp4"
const VIDEO_POSTER = "https://res.cloudinary.com/ofs4yolh/video/upload/BMW_Video_ku7o0b.jpg"

function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    const DPR = Math.min(2, window.devicePixelRatio || 1)

    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number }
    let parts: P[] = []

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * DPR
      canvas.height = h * DPR
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      const n = Math.min(70, Math.floor((w * h) / 26000))
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.22 - 0.04,
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2,
      }))
    }

    const loop = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w }
        if (p.x < -6) p.x = w + 6
        if (p.x > w + 6) p.x = -6
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0012 + p.tw)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(67, 212, 199, ${p.a * twinkle})`
        ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener("resize", resize)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
}

export default function Hero({ started }: { started: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 42, damping: 16 })
  const smy = useSpring(my, { stiffness: 42, damping: 16 })

  const headlineX = useTransform(smx, [-0.5, 0.5], [-16, 16])
  const headlineY = useTransform(smy, [-0.5, 0.5], [-9, 9])
  const cardX = useTransform(smx, [-0.5, 0.5], [26, -26])
  const cardY = useTransform(smy, [-0.5, 0.5], [16, -16])
  const bgX = useTransform(smx, [-0.5, 0.5], [-1.6, 1.6])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [mx, my])

  const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
  const reveal = (delay: number) => ({
    initial: { y: "118%", rotate: 3 },
    animate: started ? { y: "0%", rotate: 0 } : {},
    transition: { duration: 1.05, ease: EASE, delay },
  })

  return (
    <section ref={sectionRef} id="inicio" className="relative h-[100svh] min-h-[580px] overflow-hidden">
      {/* ── Video background ── */}
      <motion.div className="absolute inset-[-3%]" style={{ scale: videoScale, x: bgX }}>
        <video
          className="h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video de un BMW blanco en el taller"
        />
      </motion.div>

      {/* ── Overlay: barely darkens (10–15%), lets video colors breathe ── */}
      <div className="absolute inset-0 bg-abyss/[0.13]" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/45 via-transparent to-abyss" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-abyss to-transparent" />

      {/* ── Animated gradient wash ── */}
      <motion.div
        aria-hidden
        className="absolute -left-1/4 top-1/3 h-[60vh] w-[70vw] rounded-full opacity-[0.07] blur-[130px]"
        style={{
          background: "radial-gradient(ellipse, rgba(15,174,154,0.6), transparent 65%)",
        }}
        animate={{ x: ["0%", "16%", "0%"], y: ["0%", "-8%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-1/4 bottom-0 h-[50vh] w-[55vw] rounded-full opacity-[0.06] blur-[140px]"
        style={{
          background: "radial-gradient(ellipse, rgba(57,213,199,0.55), transparent 65%)",
        }}
        animate={{ x: ["0%", "-12%", "0%"], y: ["0%", "7%", "0%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      <Particles />

      {/* ── Content ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-20 sm:px-5 sm:pb-24 md:px-8"
      >
        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <motion.div style={{ x: headlineX, y: headlineY }} className="w-full">
            {/* Eyebrow — blurred pill only where text is */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="mb-5 sm:mb-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-abyss/25 px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-xl"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-soft opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.28em] text-ice/90">
                Bogotá · Taller de alto nivel
              </span>
            </motion.div>

            <h1 className="font-display leading-[0.9] tracking-wide text-ice">
              <span className="block overflow-hidden pb-1 text-[clamp(2.2rem,9.5vw,8.5rem)]">
                <motion.span className="block" {...reveal(0.28)}>
                  DEVOLVEMOS
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1 text-[clamp(2.2rem,9.5vw,8.5rem)]">
                <motion.span className="block" {...reveal(0.42)}>
                  <span className="text-gradient animate-shine">LA PERFECCIÓN</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2 text-[clamp(2.2rem,9.5vw,8.5rem)]">
                <motion.span className="block" {...reveal(0.56)}>
                  A TU AUTO<span className="text-teal-soft">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={started ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.78, ease: EASE }}
              className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-ice/85 md:text-lg"
            >
              Latonería y pintura de precisión japonesa en el corazón de Bogotá.
              Cada panel, cada capa, cada reflejo — como el día que nació tu máquina.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.92, ease: EASE }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <MagneticButton>
                <button
                  onClick={() => scrollToSection("#agenda")}
                  className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-teal to-teal-soft px-7 py-3.5 sm:px-8 sm:py-4 text-sm font-bold uppercase tracking-[0.14em] text-abyss shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-110"
                >
                  <CalendarCheck className="h-4 w-4 sm:h-4.5 sm:w-4.5 transition-transform duration-300 group-hover:-rotate-6" />
                  Agendar valoración
                </button>
              </MagneticButton>
              <MagneticButton>
                <button
                  onClick={() => scrollToSection("#portafolio")}
                  className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-white/15 bg-abyss/25 px-7 py-3.5 sm:px-8 sm:py-4 text-sm font-bold uppercase tracking-[0.14em] text-ice backdrop-blur-xl transition-all duration-300 hover:border-teal-soft/50 hover:bg-abyss/40"
                >
                  <Eye className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-teal-soft" />
                  Ver trabajos
                </button>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* ── Floating glass card ── */}
          <motion.div
            style={{ x: cardX, y: cardY }}
            initial={{ opacity: 0, y: 60, rotateX: 14 }}
            animate={started ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.05, ease: EASE }}
            className="hidden lg:block"
          >
            <div className="glass card-sheen animate-float rounded-2xl p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-teal text-teal" />
                  <span className="font-display text-2xl tracking-wider text-ice">{BUSINESS.rating}</span>
                </div>
                <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-teal-soft">
                  {BUSINESS.reviews} reseñas
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {HERO_STATS.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between border-b border-white/8 pb-3 last:border-0 last:pb-0">
                    <span className="text-xs uppercase tracking-[0.2em] text-mist">{s.label}</span>
                    <span className="font-display text-2xl text-ice">{s.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-white/5 px-4 py-3">
                <MapPin className="h-4 w-4 shrink-0 text-teal-soft" />
                <span className="text-xs leading-snug text-mist">{BUSINESS.address}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.3 }}
          className="pointer-events-none absolute bottom-7 left-5 right-5 flex items-center justify-between md:left-8 md:right-8"
        >
          <button
            onClick={() => scrollToSection("#nosotros")}
            className="pointer-events-auto group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-mist transition-colors hover:text-ice"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-abyss/25 backdrop-blur-xl transition-colors group-hover:border-teal-soft/60">
              <ArrowDown className="h-4 w-4 animate-bounce text-teal-soft" />
            </span>
            Desliza
          </button>
          <div className="hidden items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-mist md:flex">
            <Play className="h-3 w-3 fill-teal text-teal" />
            BMW M4 · Cabina Serviautos
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
