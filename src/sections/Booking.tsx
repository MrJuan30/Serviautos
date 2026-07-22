import { useMemo, useState, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import {
  CalendarCheck, Phone, MessageCircle, User, Car, FileText, Check,
  Clock, ChevronRight, PartyPopper,
} from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { VEHICLE_BRANDS, TIME_SLOTS, BUSINESS } from "@/lib/data"

const schema = z.object({
  nombre: z.string().min(3, "Cuéntanos tu nombre completo"),
  telefono: z.string().min(7, "Ingresa un teléfono válido").regex(/^[0-9+\s()-]+$/, "Solo números y símbolos telefónicos"),
  whatsapp: z.string().min(7, "Ingresa un WhatsApp válido").regex(/^[0-9+\s()-]+$/, "Solo números y símbolos telefónicos"),
  marca: z.string().min(1, "Selecciona la marca"),
  modelo: z.string().min(1, "Selecciona el modelo"),
  fecha: z.date({ message: "Elige una fecha" }),
  hora: z.string().min(1, "Elige una hora"),
  descripcion: z.string().min(10, "Describe brevemente el daño o servicio (mín. 10 caracteres)"),
})

type FormValues = z.infer<typeof schema>

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-ice placeholder:text-mist/60 outline-none transition-all duration-300 focus:border-teal/60 focus:bg-white/[0.06] focus:shadow-glow"

function Field({
  label, error, children,
}: { label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-mist">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Booking() {
  const [sent, setSent] = useState(false)
  const [summary, setSummary] = useState<FormValues | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nombre: "", telefono: "", whatsapp: "", marca: "", modelo: "", hora: "", descripcion: "" },
  })

  const marca = watch("marca")
  const fecha = watch("fecha")
  const hora = watch("hora")
  const modelos = useMemo(() => (marca ? VEHICLE_BRANDS[marca] ?? [] : []), [marca])

  const onSubmit = (data: FormValues) => {
    setSummary(data)
    setSent(true)
  }

  const closeSuccess = () => {
    setSent(false)
    reset()
    setSummary(null)
  }

  return (
    <section id="agenda" className="relative overflow-hidden py-14 sm:py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-15%] bottom-0 h-[520px] w-[620px] rounded-full opacity-[0.06] blur-[130px]"
        style={{ background: "radial-gradient(ellipse, #0fae9a, transparent 65%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          kicker="Reserva tu cita"
          title="Agenda tu"
          accent="valoración"
          description="Elige fecha y hora, cuéntanos sobre tu vehículo y te esperamos con el diagnóstico listo. Sin filas, sin esperas, sin sorpresas."
          align="center"
        />

        <div className="mt-8 sm:mt-10 lg:mt-16 grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          {/* Calendar column */}
          <FadeUp className="h-full">
            <div className="glass-deep flex h-full flex-col rounded-3xl p-5 sm:p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal/15 text-teal-soft">
                  <CalendarCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-wider text-ice">Elige el día</h3>
                  <p className="text-xs text-mist">{BUSINESS.hours}</p>
                </div>
              </div>

              <div className="flex justify-center overflow-x-auto rounded-2xl border border-white/8 bg-abyss/40 p-2 sm:p-3">
                <Calendar
                  mode="single"
                  selected={fecha}
                  onSelect={(d) => d && setValue("fecha", d, { shouldValidate: true })}
                  disabled={(date) => {
                    const today = new Date()
                    today.setHours(0, 0, 0, 0)
                    return date < today || date.getDay() === 0
                  }}
                  locale={es}
                  className="bg-transparent [--cell-size:2.6rem] text-ice"
                />
              </div>
              {errors.fecha && <p className="mt-2 text-xs text-red-400">{errors.fecha.message}</p>}

              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-mist">
                  <Clock className="h-3.5 w-3.5 text-teal-soft" /> Hora de tu visita
                </div>
                <div className="grid grid-cols-3 gap-1.5 xs:grid-cols-4 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5">
                  {TIME_SLOTS.map((t) => {
                    const active = hora === t
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setValue("hora", t, { shouldValidate: true })}
                        className={`rounded-lg border px-2 py-2.5 text-xs font-bold tracking-wider transition-all duration-300 ${
                          active
                            ? "border-teal bg-teal text-abyss shadow-glow"
                            : "border-white/10 bg-white/[0.04] text-mist hover:border-teal/40 hover:text-ice"
                        }`}
                      >
                        {t}
                      </button>
                    )
                  })}
                </div>
                {errors.hora && <p className="mt-2 text-xs text-red-400">{errors.hora.message}</p>}
              </div>
            </div>
          </FadeUp>

          {/* Form column */}
          <FadeUp delay={0.12} className="h-full">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-deep relative flex h-full flex-col gap-4 sm:gap-5 overflow-hidden rounded-3xl p-5 sm:p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre completo" error={errors.nombre?.message}>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
                    <input {...register("nombre")} placeholder="Tu nombre" className={`${inputCls} pl-11`} />
                  </div>
                </Field>
                <Field label="Teléfono" error={errors.telefono?.message}>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
                    <input {...register("telefono")} placeholder="300 000 0000" inputMode="tel" className={`${inputCls} pl-11`} />
                  </div>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="WhatsApp" error={errors.whatsapp?.message}>
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
                    <input {...register("whatsapp")} placeholder="300 000 0000" inputMode="tel" className={`${inputCls} pl-11`} />
                  </div>
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Marca" error={errors.marca?.message}>
                    <Select
                      value={marca}
                      onValueChange={(v) => {
                        setValue("marca", v, { shouldValidate: true })
                        setValue("modelo", "")
                      }}
                    >
                      <SelectTrigger className="h-[50px] rounded-xl border-white/10 bg-white/[0.04] text-sm text-ice">
                        <SelectValue placeholder="Marca" />
                      </SelectTrigger>
                      <SelectContent className="border-white/10 bg-deep text-ice">
                        {Object.keys(VEHICLE_BRANDS).map((b) => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Modelo" error={errors.modelo?.message}>
                    <Select
                      value={watch("modelo")}
                      onValueChange={(v) => setValue("modelo", v, { shouldValidate: true })}
                      disabled={!marca}
                    >
                      <SelectTrigger className="h-[50px] rounded-xl border-white/10 bg-white/[0.04] text-sm text-ice disabled:opacity-40">
                        <SelectValue placeholder={marca ? "Modelo" : "Primero la marca"} />
                      </SelectTrigger>
                      <SelectContent className="border-white/10 bg-deep text-ice">
                        {modelos.map((m) => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </div>

              <Field label="Describe el daño o el servicio que necesitas" error={errors.descripcion?.message}>
                <div className="relative">
                  <FileText className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-mist" />
                  <textarea
                    {...register("descripcion")}
                    rows={4}
                    placeholder="Ej: Choque en el bumper delantero, rayón profundo en la puerta derecha…"
                    className={`${inputCls} resize-none pl-11`}
                  />
                </div>
              </Field>

              <div className="mt-auto flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 pt-2">
                <p className="flex items-center gap-2 text-xs text-mist">
                  <Car className="h-4 w-4 text-teal-soft" />
                  Confirmamos tu cita por WhatsApp en minutos.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-teal to-teal-soft px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-abyss shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:brightness-110 disabled:opacity-60"
                >
                  Confirmar cita
                  <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Success overlay */}
              <AnimatePresence>
                {sent && summary && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-abyss/90 p-8 text-center backdrop-blur-xl"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-teal to-teal-soft text-abyss shadow-glow-lg"
                    >
                      <PartyPopper className="h-9 w-9" />
                    </motion.span>
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                    >
                      <h3 className="font-display text-4xl tracking-wider text-ice">¡Cita agendada!</h3>
                      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist">
                        {summary.nombre.split(" ")[0]}, te esperamos el{" "}
                        <span className="font-semibold text-teal-soft">
                          {format(summary.fecha, "EEEE d 'de' MMMM", { locale: es })}
                        </span>{" "}
                        a las <span className="font-semibold text-teal-soft">{summary.hora}</span> con tu{" "}
                        {summary.marca} {summary.modelo}. Te confirmaremos por WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={closeSuccess}
                        className="mt-6 flex items-center gap-2 rounded-full border border-teal/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-teal-soft transition-colors hover:bg-teal/10"
                      >
                        <Check className="h-4 w-4" /> Perfecto
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
