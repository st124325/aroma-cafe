"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: MapPin,
    title: "Адрес",
    content: "г. Москва, ул. Арбат, 15",
    link: "https://maps.google.com",
  },
  {
    icon: Phone,
    title: "Телефон",
    content: "+7 (495) 123-45-67",
    link: "tel:+74951234567",
  },
  {
    icon: Mail,
    title: "Email",
    content: "hello@aromacafe.ru",
    link: "mailto:hello@aromacafe.ru",
  },
  {
    icon: Clock,
    title: "Часы работы",
    content: "Ежедневно: 8:00 - 23:00",
    link: null,
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-amber-50 to-amber-100">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 font-medium tracking-widest uppercase text-sm">
            Контакты
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-950 mt-4 mb-6">
            Ждём вас в <span className="text-amber-600">гости</span>
          </h2>
          <p className="text-amber-700/70 text-lg max-w-2xl mx-auto">
            Забронируйте столик или просто загляните — мы всегда рады вас видеть!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-amber-100 p-3 rounded-xl">
                  <item.icon className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-950 mb-1">{item.title}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      className="text-amber-700 hover:text-amber-600 transition-colors"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-amber-700">{item.content}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="relative h-64 rounded-2xl overflow-hidden bg-amber-200"
            >
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.5894%2C55.7520&z=16&l=map&pt=37.5894,55.7520,pm2rdm"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="hover:saturate-100 saturate-50 transition-all duration-500"
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-xl"
          >
            <h3 className="text-2xl font-bold text-amber-950 mb-6">
              Забронировать столик
            </h3>
            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    Имя
                  </label>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    Дата
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    Время
                  </label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  Количество гостей
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white">
                  <option>1-2 гостя</option>
                  <option>3-4 гостя</option>
                  <option>5-6 гостей</option>
                  <option>Больше 6 гостей</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  Пожелания
                </label>
                <textarea
                  rows={4}
                  placeholder="Особые пожелания..."
                  className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                />
              </div>

              <Button size="lg" className="w-full">
                <Send className="h-5 w-5 mr-2" />
                Отправить заявку
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
