import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { useLenis } from "@/hooks/useLenis"
import Preloader from "@/components/Preloader"
import Navbar from "@/components/Navbar"
import CursorGlow from "@/components/CursorGlow"
import AmbientBackground from "@/components/AmbientBackground"
import Hero from "@/sections/Hero"
import FeatureBadges from "@/sections/FeatureBadges"
import About from "@/sections/About"
import Services from "@/sections/Services"
import Process from "@/sections/Process"
import Portfolio from "@/sections/Portfolio"
import Upload from "@/sections/Upload"
import PastJobs from "@/sections/PastJobs"
import Booking from "@/sections/Booking"
import Testimonials from "@/sections/Testimonials"
import Numbers from "@/sections/Numbers"
import WorkshopGallery from "@/sections/WorkshopGallery"
import FAQ from "@/sections/FAQ"
import CTA from "@/sections/CTA"
import Footer from "@/sections/Footer"
import { BUSINESS } from "@/lib/data"

function WhatsAppFloat() {
  return (
    <motion.a
      href={BUSINESS.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      initial={{ opacity: 0, scale: 0, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2.4, type: "spring", stiffness: 220, damping: 16 }}
      className="group fixed bottom-6 right-6 z-[75] md:bottom-8 md:right-8"
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-teal-soft" />
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-teal to-teal-soft text-abyss shadow-glow-lg transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="h-6 w-6" fill="currentColor" />
      </span>
      <span className="pointer-events-none absolute right-full top-1/2 mr-4 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-deep/90 px-4 py-2 text-xs font-semibold text-ice opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
        ¿Hablamos? Respuesta en minutos
      </span>
    </motion.a>
  )
}

export default function Home() {
  const [started, setStarted] = useState(false)
  useLenis()

  return (
    <div className="relative min-h-screen text-ice">
      <AmbientBackground />
      <Preloader onDone={() => setStarted(true)} />
      <CursorGlow />
      <Navbar />
      <AnimatePresence>{started && <WhatsAppFloat key="wa" />}</AnimatePresence>

      <main>
        <Hero started={started} />
        <FeatureBadges />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <Upload />
        <PastJobs />
        <Booking />
        <Testimonials />
        <Numbers />
        <WorkshopGallery />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}
