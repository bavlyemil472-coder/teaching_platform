"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const phoneNumber = "+201097716882"
  const message = "مرحباً، أريد الاستفسار عن الدورات التعليمية"
  
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 group"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
      <span className="hidden group-hover:inline-block font-medium whitespace-nowrap">
        تواصل عبر واتساب
      </span>
    </a>
  )
}
