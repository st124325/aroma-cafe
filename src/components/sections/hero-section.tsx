"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Coffee, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShaderAnimation } from "@/components/ui/shader-animation"
import { CircularRevealHeading } from "@/components/ui/circular-reveal-heading"

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < breakpoint)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [breakpoint])
  
  return isMobile
}

const coffeeItems = [
  {
    text: "ЭСПРЕССО",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600"
  },
  {
    text: "КАПУЧИНО",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
  },
  {
    text: "ЛАТТЕ",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600"
  },
  {
    text: "ДЕСЕРТЫ",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600"
  }
];

export function HeroSection() {
  const isMobile = useIsMobile()
  
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
      {/* Shader Background */}
      <ShaderAnimation className="absolute inset-0 w-full h-full" />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/40 via-transparent to-amber-950/80" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Circular Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <CircularRevealHeading
              items={coffeeItems}
              centerText={
                <div className="text-center">
                  <Coffee className={isMobile ? "h-6 w-6 mx-auto mb-1 text-amber-700" : "h-10 w-10 mx-auto mb-2 text-amber-700"} />
                  <div className={isMobile ? "text-lg font-bold text-amber-900" : "text-2xl lg:text-3xl font-bold text-amber-900"}>
                    AROMA
                  </div>
                  <div className={isMobile ? "text-sm font-medium text-amber-700" : "text-lg lg:text-xl font-medium text-amber-700"}>
                    CAFE
                  </div>
                </div>
              }
              size={isMobile ? "sm" : "lg"}
              theme="coffee"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center lg:text-left max-w-xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="text-amber-400 text-lg font-medium tracking-widest uppercase">
                С 2010 года
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6 leading-tight"
            >
              Искусство
              <br />
              <span className="text-amber-400">настоящего кофе</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-amber-100/80 mb-8"
            >
              Погрузитесь в мир изысканного вкуса. Каждая чашка — это история, 
              рассказанная зёрнами из лучших плантаций мира.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button size="lg">
                Открыть меню
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
                Забронировать
              </Button>
            </motion.div>

            {/* Info badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mt-10 text-amber-100/70"
            >
              <div className="flex items-center gap-2 bg-amber-950/50 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin size={18} className="text-amber-400" />
                <span className="text-sm">Москва, ул. Арбат, 15</span>
              </div>
              <div className="flex items-center gap-2 bg-amber-950/50 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock size={18} className="text-amber-400" />
                <span className="text-sm">Ежедневно: 8:00 - 23:00</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-amber-400 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}
