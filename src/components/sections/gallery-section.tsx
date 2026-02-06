"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600",
    alt: "Интерьер кофейни",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400",
    alt: "Латте-арт",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
    alt: "Чашка кофе",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600",
    alt: "Уютный уголок",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400",
    alt: "Кофейные зёрна",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400",
    alt: "Бариста за работой",
    size: "small",
  },
]

export function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="gallery" className="py-24 bg-amber-950 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-medium tracking-widest uppercase text-sm">
            Галерея
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Атмосфера <span className="text-amber-400">AromaCafe</span>
          </h2>
          <p className="text-amber-100/70 text-lg max-w-2xl mx-auto">
            Загляните в наш уютный мир, где каждый уголок создан для вашего комфорта
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                image.size === "large" ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-amber-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-medium">{image.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
