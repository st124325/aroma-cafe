"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Coffee, Milk, Sparkles, Cake } from "lucide-react"
import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { MenuCard } from "@/components/ui/menu-card"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    icon: <Coffee className="size-6 text-white" />,
    title: "Эспрессо",
    description: "Классический итальянский эспрессо с насыщенным вкусом и богатой кремой",
    price: "180 ₽",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600",
  },
  {
    icon: <Coffee className="size-6 text-white" />,
    title: "Американо",
    description: "Эспрессо разбавленный горячей водой для мягкого вкуса",
    price: "200 ₽",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600",
  },
  {
    icon: <Milk className="size-6 text-white" />,
    title: "Капучино",
    description: "Эспрессо с шелковистой молочной пенкой и латте-артом",
    price: "280 ₽",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
  },
  {
    icon: <Milk className="size-6 text-white" />,
    title: "Латте",
    description: "Мягкий кофейный напиток с большим количеством молока",
    price: "300 ₽",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600",
  },
  {
    icon: <Milk className="size-6 text-white" />,
    title: "Флэт Уайт",
    description: "Двойной эспрессо с бархатистым молоком из Австралии",
    price: "320 ₽",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600",
  },
  {
    icon: <Sparkles className="size-6 text-white" />,
    title: "Раф Лавандовый",
    description: "Нежный раф-кофе с ароматом лаванды и сливками",
    price: "380 ₽",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
  },
  {
    icon: <Sparkles className="size-6 text-white" />,
    title: "Карамельный Макиато",
    description: "Эспрессо с карамельным сиропом и молочной пенкой",
    price: "350 ₽",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600",
  },
  {
    icon: <Cake className="size-6 text-white" />,
    title: "Тирамису",
    description: "Классический итальянский десерт с маскарпоне и кофе",
    price: "420 ₽",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
  },
  {
    icon: <Cake className="size-6 text-white" />,
    title: "Чизкейк",
    description: "Нежный сливочный чизкейк с ягодным соусом",
    price: "380 ₽",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600",
  },
  {
    icon: <Cake className="size-6 text-white" />,
    title: "Круассан",
    description: "Свежий масляный круассан с миндальной начинкой",
    price: "220 ₽",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600",
  },
]

export function MenuSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-amber-950 via-amber-900 to-amber-950 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-medium tracking-widest uppercase text-sm">
            Наше меню
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Выбери свой <span className="text-amber-400">идеальный</span> кофе
          </h2>
          <p className="text-amber-100/70 text-lg max-w-2xl mx-auto">
            Бесконечная лента наших лучших напитков и десертов. Наведите для деталей.
          </p>
        </motion.div>
      </div>

      {/* Infinite Slider - First row */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-8"
      >
        <InfiniteSlider 
          gap={24} 
          duration={140} 
          durationOnHover={300}
          className="py-4"
        >
          {menuItems.slice(0, 5).map((item, index) => (
            <MenuCard key={index} {...item} />
          ))}
        </InfiniteSlider>
      </motion.div>

      {/* Infinite Slider - Second row (reverse) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <InfiniteSlider 
          gap={24} 
          duration={160} 
          durationOnHover={300}
          reverse
          className="py-4"
        >
          {menuItems.slice(5).map((item, index) => (
            <MenuCard key={index} {...item} />
          ))}
        </InfiniteSlider>
      </motion.div>

      {/* View Full Menu Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-center mt-16"
      >
        <Button 
          size="lg" 
          variant="outline"
          className="border-amber-400 text-amber-400 hover:bg-amber-400/20"
        >
          Полное меню
        </Button>
      </motion.div>
    </section>
  )
}
