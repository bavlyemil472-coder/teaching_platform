"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-background border border-border rounded-3xl p-12 shadow-2xl shadow-primary/10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            هل لديك مادة محيرة؟
            <br />
            <span className="text-primary">حصتك تسهلها لك</span>
          </h2>
          
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            انضم الآن إلى آلاف الطلاب الذين يثقون بنا واحصل على دروس خصوصية مباشرة مع أفضل المعلمين
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg">
                سجل الآن مجاناً
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
            <a href="tel:+201097716882">
              <Button variant="outline" size="lg" className="border-border hover:bg-muted px-10 py-6 text-lg">
                <Phone className="w-5 h-5 ml-2" />
                اتصل بنا
              </Button>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span dir="ltr">+20 10 977 16 882</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span dir="ltr">+966 55 201 8819</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>www.hissatak.online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
