"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Award, Users, Coffee, Heart } from "lucide-react"
import Image from "next/image"

const stats = [
  { icon: Coffee, value: "50+", label: "Сортов кофе" },
  { icon: Users, value: "15K+", label: "Гостей в месяц" },
  { icon: Award, value: "12", label: "Наград" },
  { icon: Heart, value: "99%", label: "Довольных гостей" },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-amber-950 to-amber-900 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
                alt="Бариста готовит кофе"
                fill
                className="object-cover"
              />
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/50 to-transparent" />
            </div>
            
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 lg:-right-8 bg-amber-400 text-amber-950 p-6 rounded-2xl shadow-2xl"
            >
              <p className="text-4xl font-bold">14+</p>
              <p className="text-sm font-medium">Лет опыта</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-amber-400 font-medium tracking-widest uppercase text-sm">
              О нас
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Наша история начинается с <span className="text-amber-400">любви к кофе</span>
            </h2>
            <p className="text-amber-100/70 text-lg mb-6 leading-relaxed">
              AromaCafe — это место, где каждая чашка кофе создаётся с любовью и вниманием к деталям. 
              Наши бариста проходят обучение у лучших мастеров мира, чтобы каждый глоток 
              приносил вам удовольствие.
            </p>
            <p className="text-amber-100/70 text-lg mb-10 leading-relaxed">
              Мы используем только свежеобжаренные зёрна арабики из лучших плантаций 
              Эфиопии, Колумбии и Бразилии. Каждая партия проходит строгий контроль качества.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="h-8 w-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-amber-100/60 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
