"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Coffee, Menu, X } from "lucide-react"
import { GlassButton } from "@/components/ui/glass-button"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Главная", href: "#hero" },
  { name: "О нас", href: "#about" },
  { name: "Меню", href: "#menu" },
  { name: "Галерея", href: "#gallery" },
  { name: "Контакты", href: "#contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-amber-950/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 z-50">
            <Coffee className="h-8 w-8 text-amber-400" />
            <span className="text-2xl font-bold text-white">
              Aroma<span className="text-amber-400">Cafe</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>
                <GlassButton 
                  variant="default"
                  size="sm"
                  className="hover:scale-105 transition-transform"
                >
                  {link.name}
                </GlassButton>
              </a>
            ))}
            <a href="#contact">
              <GlassButton 
                variant="primary"
                size="default"
                className="ml-2 hover:scale-105 transition-transform"
              >
                Заказать столик
              </GlassButton>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <GlassButton 
                  variant="default"
                  size="sm"
                  className="w-full"
                >
                  {link.name}
                </GlassButton>
              </a>
            ))}
            <a
              href="#contact"
              className="block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <GlassButton 
                variant="primary"
                size="default"
                className="w-full mt-2"
              >
                Заказать столик
              </GlassButton>
            </a>
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}
