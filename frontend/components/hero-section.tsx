"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, Star, Users, BookOpen, Award } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
              <Star className="w-4 h-4 text-secondary fill-secondary" />
              <span className="text-sm text-foreground">منصة معتمدة وموثوقة</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              وفر وقتك وجهدك
              <br />
              <span className="text-primary">وتعلم من مكانك</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              نأسسهم صح لمستقبل مشرق. احصل على دروس خصوصية مباشرة عن بعد مع نخبة من أفضل المعلمين في جميع المواد الدراسية
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg w-full sm:w-auto">
                  ابدأ رحلة التعلم
                </Button>
              </Link>
              <a 
                href="https://youtube.com/shorts/MZOg2cMVUzI" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="border-border hover:bg-muted px-8 py-6 text-lg w-full sm:w-auto">
                  <Play className="w-5 h-5 ml-2 fill-current" />
                  شاهد الفيديو
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-foreground">
                  <Users className="w-6 h-6 text-primary" />
                  <span>+1000</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">طالب مسجل</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-foreground">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <span>+50</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">معلم محترف</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-foreground">
                  <Award className="w-6 h-6 text-primary" />
                  <span>98%</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">نسبة الرضا</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-02%20at%204.32.23%20PM%20%282%29-nS3PZCA6Pg87nsvazxgrj0xo7ABAML.jpeg"
                alt="منصة حصتك التعليمية - تعلم من مكانك"
                width={600}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <Star className="w-6 h-6 text-secondary-foreground fill-current" />
                </div>
                <div>
                  <p className="font-bold text-foreground">4.9/5</p>
                  <p className="text-sm text-muted-foreground">تقييم الطلاب</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
