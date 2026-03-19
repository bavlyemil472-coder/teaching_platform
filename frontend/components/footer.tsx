"use client"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Youtube, Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* About */}
          <div className="space-y-4">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-28%20at%206.24.35%20AM-fH8jsh1kXGmENEgaS6zrr6lfSFWGgF.jpeg"
              alt="أكاديمية حصتك"
              width={160}
              height={70}
              className="h-16 w-auto object-contain"
            />
            <p className="text-muted-foreground leading-relaxed">
              منصة تعليمية متكاملة توفر دروس خصوصية مباشرة عن بعد مع أفضل المعلمين في جميع المواد الدراسية
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                  المميزات
                </Link>
              </li>
              <li>
                <Link href="#courses" className="text-muted-foreground hover:text-primary transition-colors">
                  الدورات
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                  تسجيل الدخول
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">تواصل معنا</h3>
            <ul className="space-y-3">

              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+201097716882" dir="ltr" className="hover:text-primary">
                  +20 10 977 16 882
                </a>
              </li>

              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+966552018819" dir="ltr" className="hover:text-primary">
                  +966 55 201 8819
                </a>
              </li>

              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@hissatak.online" className="hover:text-primary">
                  info@hissatak.online
                </a>
              </li>

              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>مصر - السعودية</span>
              </li>

            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-foreground font-bold text-lg">تابعنا</h3>

            <div className="flex items-center gap-4">

              <a
                href="https://www.youtube.com/@hissatak"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href="https://facebook.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="https://instagram.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

            </div>

            <p className="text-muted-foreground text-sm">
              تابعنا على منصات التواصل الاجتماعي للحصول على آخر الأخبار والعروض
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-muted-foreground text-sm">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} أكاديمية حصتك
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">

            <Link href="/privacy" className="hover:text-primary transition-colors">
              سياسة الخصوصية
            </Link>

            <Link href="/terms" className="hover:text-primary transition-colors">
              الشروط والأحكام
            </Link>

          </div>
        </div>

      </div>
    </footer>
  )
}