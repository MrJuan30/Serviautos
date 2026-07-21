import { useRef, type ReactNode, type MouseEvent } from "react"

export default function MagneticButton({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || window.matchMedia("(pointer: coarse)").matches) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
    el.style.transform = "translate(0px, 0px)"
    setTimeout(() => {
      if (el) el.style.transition = ""
    }, 550)
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  )
}
