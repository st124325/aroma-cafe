"use client"

import { motion } from "framer-motion"

export function CoffeeSteam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-gradient-to-t from-amber-200/30 to-transparent rounded-full"
          style={{
            left: `${20 + i * 12}%`,
            bottom: "40%",
            height: "100px",
          }}
          animate={{
            y: [0, -100, -200],
            opacity: [0, 0.6, 0],
            scaleX: [1, 1.5, 2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}
