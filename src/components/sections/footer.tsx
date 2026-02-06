"use client"

import { Coffee, Instagram, Facebook, Send } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-100 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <Coffee className="h-8 w-8 text-amber-400" />
              <span className="text-2xl font-bold text-white">
                Aroma<span className="text-amber-400">Cafe</span>
              </span>
            </a>
            <p className="text-amber-100/60 mb-6 max-w-md">
              Место, где каждая чашка кофе — это путешествие в мир вкуса. 
              Присоединяйтесь к нашей кофейной семье.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-amber-900 p-3 rounded-xl hover:bg-amber-800 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-amber-900 p-3 rounded-xl hover:bg-amber-800 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-amber-900 p-3 rounded-xl hover:bg-amber-800 transition-colors"
              >
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Навигация</h4>
            <ul className="space-y-3">
              {["Главная", "О нас", "Меню", "Галерея", "Контакты"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link === "Главная" ? "hero" : link.toLowerCase()}`}
                    className="text-amber-100/60 hover:text-amber-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Часы работы</h4>
            <ul className="space-y-3 text-amber-100/60">
              <li className="flex justify-between">
                <span>Пн - Пт</span>
                <span>8:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Сб - Вс</span>
                <span>9:00 - 00:00</span>
              </li>
              <li className="mt-4 pt-4 border-t border-amber-800">
                <span className="text-amber-400">Бранч по выходным</span>
                <br />
                <span className="text-sm">10:00 - 14:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-amber-100/40 text-sm">
            © 2026 AromaCafe. Все права защищены.
          </p>
          <div className="flex gap-6 text-sm text-amber-100/40">
            <a href="#" className="hover:text-amber-400 transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-amber-400 transition-colors">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
