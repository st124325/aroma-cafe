"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface MenuCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  price: string;
  image: string;
  className?: string;
}

export function MenuCard({
  icon,
  title,
  description,
  price,
  image,
  className,
}: MenuCardProps) {
  return (
    <div
      className={cn(
        "group relative flex-shrink-0 w-[320px] h-[420px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500",
        "bg-gradient-to-b from-amber-900 to-amber-950",
        "border-2 border-amber-700/30 hover:border-amber-400/60",
        "hover:shadow-[0_20px_60px_-15px_rgba(180,83,9,0.5)]",
        "hover:-translate-y-2",
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950 via-amber-950/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        {/* Icon */}
        {icon && (
          <div className="absolute top-4 right-4 bg-amber-600/80 backdrop-blur-sm p-3 rounded-2xl transition-all duration-300 group-hover:bg-amber-500 group-hover:scale-110">
            {icon}
          </div>
        )}

        {/* Text content */}
        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-white group-hover:text-amber-300 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-amber-200/70 text-sm leading-relaxed group-hover:text-amber-100 transition-colors duration-300">
            {description}
          </p>
          
          {/* Price and button */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-3xl font-bold text-amber-400 group-hover:text-amber-300 transition-colors duration-300">
              {price}
            </span>
            <button className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
              Заказать
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
