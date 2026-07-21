import { motion, useReducedMotion, type Variants } from "framer-motion"
import type { ReactNode } from "react"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Split a headline into animated words with a single container trigger */
export function SplitReveal({
  text,
  className = "",
  as: Tag = "span",
  delay = 0,
  stagger = 0.045,
  once = true,
}: {
  text: string
  className?: string
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div"
  delay?: number
  stagger?: number
  once?: boolean
}) {
  const reduce = useReducedMotion()
  const words = text.split(" ")
  const MotionTag = motion[Tag] as typeof motion.span

  if (reduce) return <MotionTag className={className}>{text}</MotionTag>

  return (
    <MotionTag
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-8% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
        >
          <motion.span
            className={`inline-block will-change-transform ${className}`}
            variants={{
              hidden: { y: "115%", rotate: 4 },
              visible: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

const fadeVariants: Variants = {
  hidden: (d: { y: number; blur: number }) => ({
    opacity: 0,
    y: d.y,
    filter: `blur(${d.blur}px)`,
  }),
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
}

export function FadeUp({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  y = 42,
  blur = 8,
  once = true,
}: {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
  blur?: number
  once?: boolean
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      custom={{ y, blur }}
      variants={fadeVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export function ScaleReveal({
  children,
  className = "",
  delay = 0,
  once = true,
}: {
  children: ReactNode
  className?: string
  delay?: number
  once?: boolean
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Image that reveals with a clip mask + settles its inner zoom */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduce ? undefined : { clipPath: "inset(12% 8% 12% 8% round 16px)", opacity: 0 }}
      whileInView={reduce ? undefined : { clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={reduce ? undefined : { scale: 1.18 }}
        whileInView={reduce ? undefined : { scale: 1 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1.4, ease: EASE, delay }}
      />
    </motion.div>
  )
}
