import { useCallback, useRef, useState, type DragEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  UploadCloud, ImagePlus, X, Check, Info, Send,
  CarFront, Car, RectangleHorizontal, Camera, Images, AlertTriangle,
  type LucideIcon,
} from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"

type Slot = {
  id: string
  label: string
  hint: string
  icon: LucideIcon
  multiple: boolean
}

const SLOTS: Slot[] = [
  { id: "front", label: "Frontal", hint: "Vista de frente", icon: CarFront, multiple: false },
  { id: "rear", label: "Trasera", hint: "Vista posterior", icon: Car, multiple: false },
  { id: "left", label: "Lateral izquierdo", hint: "Perfil completo", icon: RectangleHorizontal, multiple: false },
  { id: "right", label: "Lateral derecho", hint: "Perfil completo", icon: RectangleHorizontal, multiple: false },
  { id: "damage", label: "Fotos del daño", hint: "Primeros planos", icon: AlertTriangle, multiple: true },
  { id: "extra", label: "Adicionales", hint: "Cualquier ángulo", icon: Images, multiple: true },
]

type FilesMap = Record<string, { url: string; name: string }[]>

export default function Upload() {
  const [files, setFiles] = useState<FilesMap>({})
  const [dragOver, setDragOver] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  const totalFiles = Object.values(files).reduce((acc, f) => acc + f.length, 0)

  const addFiles = useCallback((slotId: string, list: FileList | null, multiple: boolean) => {
    if (!list) return
    const incoming = Array.from(list)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, multiple ? 6 : 1)
      .map((f) => ({ url: URL.createObjectURL(f), name: f.name }))
    if (!incoming.length) return
    setFiles((prev) => ({
      ...prev,
      [slotId]: multiple ? [...(prev[slotId] ?? []), ...incoming].slice(0, 6) : incoming,
    }))
  }, [])

  const removeFile = (slotId: string, index: number) => {
    setFiles((prev) => {
      const next = [...(prev[slotId] ?? [])]
      URL.revokeObjectURL(next[index].url)
      next.splice(index, 1)
      return { ...prev, [slotId]: next }
    })
  }

  const onDrop = (e: DragEvent, slot: Slot) => {
    e.preventDefault()
    setDragOver(null)
    addFiles(slot.id, e.dataTransfer.files, slot.multiple)
  }

  const submit = () => {
    if (!totalFiles) return
    setSent(true)
    setTimeout(() => setSent(false), 4200)
  }

  return (
    <section id="subir" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/4 h-[480px] w-[480px] rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: "radial-gradient(circle, #43d4c7, transparent 65%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Valoración digital"
          title="Sube tu vehículo,"
          accent="recibe tu valoración"
          description="Tómale fotos a tu auto desde cada ángulo y del daño que quieres reparar. Nuestro equipo las revisa y te contacta en menos de 24 horas hábiles con una valoración preliminar."
          align="center"
        />

        <FadeUp delay={0.25} className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2.5 rounded-full border border-teal/25 bg-teal/[0.07] px-5 py-2.5">
          <Info className="h-4 w-4 shrink-0 text-teal-soft" />
          <span className="text-xs font-medium tracking-wide text-teal-soft">Esta función es demostrativa.</span>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SLOTS.map((slot, i) => {
            const slotFiles = files[slot.id] ?? []
            const hasFiles = slotFiles.length > 0
            const isDrag = dragOver === slot.id
            const Icon = slot.icon
            return (
              <FadeUp key={slot.id} delay={i * 0.07} className="h-full">
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(slot.id) }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={(e) => onDrop(e, slot)}
                  onClick={() => inputRefs.current[slot.id]?.click()}
                  className={`group relative flex h-full min-h-[210px] cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-dashed p-6 transition-all duration-400 ${
                    isDrag
                      ? "border-teal-soft bg-teal/10 shadow-glow"
                      : hasFiles
                        ? "border-teal/40 bg-surface"
                        : "border-white/12 bg-surface/50 hover:border-teal/40 hover:bg-surface"
                  }`}
                >
                  <input
                    ref={(el) => { inputRefs.current[slot.id] = el }}
                    type="file"
                    accept="image/*"
                    multiple={slot.multiple}
                    className="hidden"
                    onChange={(e) => { addFiles(slot.id, e.target.files, slot.multiple); e.target.value = "" }}
                  />

                  <div className="flex items-start justify-between">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-xl border transition-all duration-400 ${
                        hasFiles
                          ? "border-teal/50 bg-teal text-abyss shadow-glow"
                          : "border-white/10 bg-white/[0.04] text-teal-soft group-hover:border-teal/30"
                      }`}
                    >
                      {hasFiles ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    {slot.multiple && (
                      <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-mist">
                        Hasta 6
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-2xl tracking-wider text-ice">{slot.label}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-mist">{slot.hint}</p>

                  <AnimatePresence mode="popLayout">
                    {hasFiles ? (
                      <motion.div
                        key="previews"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-5 flex flex-wrap gap-2.5"
                      >
                        {slotFiles.map((f, idx) => (
                          <motion.div
                            layout
                            key={f.url}
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.6 }}
                            className="group/thumb relative h-16 w-16 overflow-hidden rounded-lg border border-white/15"
                          >
                            <img src={f.url} alt={f.name} className="h-full w-full object-cover" />
                            <button
                              onClick={(e) => { e.stopPropagation(); removeFile(slot.id, idx) }}
                              className="absolute inset-0 grid place-items-center bg-abyss/70 opacity-0 transition-opacity group-hover/thumb:opacity-100"
                              aria-label="Eliminar foto"
                            >
                              <X className="h-4 w-4 text-white" />
                            </button>
                          </motion.div>
                        ))}
                        {(slot.multiple ? slotFiles.length < 6 : false) && (
                          <div className="grid h-16 w-16 place-items-center rounded-lg border border-dashed border-white/20 text-mist">
                            <ImagePlus className="h-4 w-4" />
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-5 flex items-center gap-2.5 text-mist"
                      >
                        <UploadCloud className={`h-4 w-4 transition-colors ${isDrag ? "text-teal-soft" : ""}`} />
                        <span className="text-xs">
                          {isDrag ? "Suelta aquí" : "Arrastra o haz clic para subir"}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* camera corner brackets */}
                  <Camera className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 text-white/10 transition-colors duration-300 group-hover:text-teal/40" />
                </div>
              </FadeUp>
            )
          })}
        </div>

        <FadeUp delay={0.2} className="mt-12 flex flex-col items-center gap-4">
          <button
            onClick={submit}
            disabled={!totalFiles}
            className={`group flex items-center gap-3 rounded-full px-9 py-4 text-sm font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
              totalFiles
                ? "bg-gradient-to-r from-teal to-teal-soft text-abyss shadow-glow hover:shadow-glow-lg hover:brightness-110"
                : "cursor-not-allowed border border-white/10 text-mist"
            }`}
          >
            {sent ? <Check className="h-4.5 w-4.5" /> : <Send className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />}
            {sent ? "¡Fotos recibidas!" : `Enviar para valoración${totalFiles ? ` (${totalFiles})` : ""}`}
          </button>
          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-teal-soft"
              >
                Gracias — en un taller real estas fotos llegarían directo a nuestro equipo.
              </motion.p>
            )}
          </AnimatePresence>
        </FadeUp>
      </div>
    </section>
  )
}
