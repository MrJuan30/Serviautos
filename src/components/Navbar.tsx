import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, Star } from "lucide-react"
import { NAV_LINKS, BUSINESS } from "@/lib/data"
import { scrollToSection } from "@/hooks/useLenis"
import MagneticButton from "./MagneticButton"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setVisible(y > window.innerHeight * 0.55)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    setTimeout(() => scrollToSection(href), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: visible ? 0 : -90, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
          scrolled ? "glass-deep shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)]" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
          <button onClick={() => go("#inicio")} className="group flex items-center gap-3" aria-label="Ir al inicio">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-teal to-teal-soft font-display text-lg text-abyss shadow-glow transition-transform duration-500 group-hover:rotate-[8deg]">
              LD
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-xl tracking-[0.18em] text-ice">SERVIAUTOS</span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-teal-soft">Latonería · Pintura</span>
            </span>
          </button>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => go(link.href)}
                  className="group relative text-[13px] font-medium uppercase tracking-[0.14em] text-mist transition-colors hover:text-ice"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-teal to-teal-soft transition-all duration-400 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="mr-1 hidden items-center gap-1.5 text-xs text-mist xl:flex">
              <Star className="h-3.5 w-3.5 fill-teal text-teal" />
              <span className="font-semibold text-ice">{BUSINESS.rating}</span>
              <span>({BUSINESS.reviews})</span>
            </div>
            <MagneticButton>
              <button
                onClick={() => go("#agenda")}
                className="hidden rounded-full bg-gradient-to-r from-teal to-teal-soft px-6 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] text-abyss shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-110 sm:block"
              >
                Agendar
              </button>
            </MagneticButton>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ice lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[85] flex flex-col bg-abyss/92 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-5">
              <span className="font-display text-xl tracking-[0.18em] text-ice">SERVIAUTOS LD</span>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ice"
                aria-label="Cerrar menú"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(link.href)}
                  className="group flex items-baseline gap-4 border-b border-white/6 py-4 text-left"
                >
                  <span className="font-display text-sm text-teal">0{i + 1}</span>
                  <span className="font-display text-4xl tracking-wider text-ice transition-colors group-hover:text-teal-soft">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="px-8 pb-10"
            >
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-teal to-teal-soft py-4 font-bold uppercase tracking-widest text-abyss"
              >
                <Phone className="h-4 w-4" /> {BUSINESS.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
