import { SplitReveal, FadeUp } from "./Reveal"

export default function SectionHeading({
  kicker,
  title,
  accent,
  description,
  align = "left",
  className = "",
}: {
  kicker: string
  title: string
  accent?: string
  description?: string
  align?: "left" | "center"
  className?: string
}) {
  const centered = align === "center"
  return (
    <div className={`${centered ? "flex flex-col items-center text-center" : ""} ${className}`}>
      <FadeUp y={18} blur={4}>
        <span className="kicker">{kicker}</span>
      </FadeUp>
      <h2 className="mt-5 font-display text-5xl leading-[0.95] tracking-wide text-ice sm:text-6xl lg:text-7xl">
        <SplitReveal text={title} />
        {accent && (
          <>
            {" "}
            <SplitReveal text={accent} className="text-gradient animate-shine" delay={0.15} />
          </>
        )}
      </h2>
      {description && (
        <FadeUp delay={0.25} className={`mt-6 max-w-xl text-base leading-relaxed text-fog ${centered ? "mx-auto" : ""}`}>
          <p>{description}</p>
        </FadeUp>
      )}
    </div>
  )
}
