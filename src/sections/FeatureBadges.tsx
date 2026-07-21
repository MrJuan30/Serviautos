import {
  ShieldCheck, SprayCan, Wind, Pipette, BadgeCheck, HeartHandshake,
  type LucideIcon,
} from "lucide-react"
import { FadeUp } from "@/components/Reveal"

const BADGES: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck,    label: "Garantía escrita" },
  { icon: SprayCan,       label: "Pintura premium" },
  { icon: Wind,           label: "Cabina presurizada" },
  { icon: Pipette,        label: "Color matching" },
  { icon: BadgeCheck,     label: "Acabado OEM" },
  { icon: HeartHandshake, label: "Atención personalizada" },
]

export default function FeatureBadges() {
  return (
    <section aria-label="Garantías del taller" className="relative border-y border-white/[0.06] py-7 md:py-9">
      {/* Very subtle section accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          background:
            "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(57,213,199,1), transparent)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-5 md:gap-3 md:px-8">
        {BADGES.map((b, i) => (
          <FadeUp key={b.label} delay={i * 0.06} y={16} blur={4}>
            <span className="group flex cursor-default items-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.09] bg-white/[0.035] px-4.5 py-2.5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-0.5 hover:border-teal-soft/35 hover:bg-teal/[0.06] hover:shadow-[0_0_22px_-6px_rgba(57,213,199,0.25)]">
              <b.icon className="h-3.5 w-3.5 shrink-0 text-teal-soft/80 transition-all duration-500 group-hover:text-teal-soft group-hover:scale-110" />
              <span className="text-[11px] font-semibold tracking-[0.08em] text-white/75 transition-colors duration-300 group-hover:text-white/95">
                {b.label}
              </span>
            </span>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
