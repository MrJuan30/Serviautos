import { useEffect, useRef } from "react"

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(pointer: coarse)").matches) return

    const glow = glowRef.current
    const dot = dotRef.current
    if (!glow || !dot) return

    let gx = window.innerWidth / 2
    let gy = window.innerHeight / 2
    let tx = gx
    let ty = gy
    let raf = 0
    let visible = false

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!visible) {
        visible = true
        glow.style.opacity = "1"
        dot.style.opacity = "1"
      }
      dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`
    }

    const loop = () => {
      gx += (tx - gx) * 0.08
      gy += (ty - gy) * 0.08
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    const onLeave = () => {
      visible = false
      glow.style.opacity = "0"
      dot.style.opacity = "0"
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    document.documentElement.addEventListener("mouseleave", onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-500 hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(15,174,154,0.06) 0%, rgba(15,174,154,0.025) 32%, transparent 68%)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] h-1.5 w-1.5 rounded-full bg-teal-soft opacity-0 transition-opacity duration-500 hidden md:block"
        style={{ boxShadow: "0 0 14px 3px rgba(67,212,199,0.7)" }}
      />
    </>
  )
}
