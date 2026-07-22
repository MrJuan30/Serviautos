import { MapPin, Phone, Clock, Star, MessageCircle, ArrowUp } from "lucide-react"
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/data"
import { scrollToSection, getLenis } from "@/hooks/useLenis"

export default function Footer() {
  const toTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 1.8 })
    else window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer id="contacto" className="relative border-t border-white/6 bg-deep/80">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 md:px-8 md:py-20">
        <div className="grid gap-10 sm:gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-teal to-teal-soft font-display text-lg text-abyss shadow-glow">
                LD
              </span>
              <div className="leading-none">
                <div className="font-display text-2xl tracking-[0.18em] text-ice">SERVIAUTOS L.D</div>
                <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] text-teal-soft">
                  Latonería · Pintura · Bogotá
                </div>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
              Taller de latonería y pintura automotriz de alta gama. Devolvemos la perfección
              a tu auto con disciplina japonesa y tecnología de vanguardia.
            </p>
            <div className="mt-6 flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.07] px-4 py-2 w-fit">
              <Star className="h-4 w-4 fill-teal text-teal" />
              <span className="text-sm font-bold text-ice">{BUSINESS.rating}</span>
              <span className="text-xs text-mist">· {BUSINESS.reviews} reseñas en Google</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.26em] text-mist">Navegación</h4>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollToSection(l.href)}
                    className="text-sm text-ice/75 transition-colors hover:text-teal-soft"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.26em] text-mist">Servicios</h4>
            <ul className="mt-6 space-y-3.5">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollToSection("#servicios")}
                    className="text-sm text-ice/75 transition-colors hover:text-teal-soft"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.26em] text-mist">Contacto</h4>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft" />
                <span className="text-ice/75">{BUSINESS.address}</span>
              </li>
              <li>
                <a href={BUSINESS.phoneHref} className="flex items-center gap-3 text-ice/75 transition-colors hover:text-teal-soft">
                  <Phone className="h-4 w-4 shrink-0 text-teal-soft" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-ice/75 transition-colors hover:text-teal-soft"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-teal-soft" />
                  WhatsApp directo
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-soft" />
                <span className="text-ice/75">{BUSINESS.hours}</span>
              </li>
            </ul>
            <button
              onClick={() => scrollToSection("#agenda")}
              className="mt-7 rounded-full bg-gradient-to-r from-teal to-teal-soft px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-abyss shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-110"
            >
              Agendar valoración
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/6 pt-8 md:flex-row">
          <p className="text-xs text-mist">
            © {new Date().getFullYear()} {BUSINESS.fullName}. Todos los derechos reservados.
          </p>
          <p className="font-display text-sm tracking-[0.3em] text-white/25">
            HECHO CON PRECISIÓN EN BOGOTÁ
          </p>
          <button
            onClick={toTop}
            className="group flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-mist transition-colors hover:text-teal-soft"
            aria-label="Volver arriba"
          >
            Volver arriba
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/12 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-teal-soft/60">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
