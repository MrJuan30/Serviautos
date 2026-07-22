import { MessageCircleQuestion, ArrowUpRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { FadeUp } from "@/components/Reveal"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FAQS, BUSINESS } from "@/lib/data"

export default function FAQ() {
  return (
    <section id="faq" className="relative py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading
              kicker="Preguntas frecuentes"
              title="Dudas claras,"
              accent="respuestas claras"
              description="Todo lo que nuestros clientes preguntan antes de dejarnos su auto. ¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos hoy mismo."
            />
            <FadeUp delay={0.3} className="mt-10">
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-white/12 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ice transition-all duration-300 hover:border-teal-soft/60 hover:bg-teal/10"
              >
                <MessageCircleQuestion className="h-4.5 w-4.5 text-teal-soft" />
                Preguntar por WhatsApp
                <ArrowUpRight className="h-4 w-4 text-teal-soft transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </FadeUp>
          </div>

          <FadeUp delay={0.15}>
            <Accordion type="single" collapsible className="space-y-3">
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="overflow-hidden rounded-2xl border border-white/8 bg-surface/60 px-6 transition-colors duration-300 data-[state=open]:border-teal/30 data-[state=open]:bg-surface"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-xl tracking-wider text-ice hover:text-teal-soft hover:no-underline [&[data-state=open]>svg]:text-teal-soft">
                    <span className="flex items-baseline gap-4">
                      <span className="text-sm text-teal/60">0{i + 1}</span>
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-9 text-sm leading-relaxed text-mist">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
