"use client"
import { Video, Clock, Shield, Headphones, GraduationCap, Globe } from "lucide-react"

const features = [
  {
    icon: Video,
    title: "دروس مباشرة",
    description: "حصص تفاعلية مباشرة مع المعلم وجهاً لوجه عبر الفيديو"
  },
  {
    icon: Clock,
    title: "مواعيد مرنة",
    description: "اختر الوقت المناسب لك من بين مئات المواعيد المتاحة"
  },
  {
    icon: Shield,
    title: "معلمون معتمدون",
    description: "جميع معلمينا حاصلون على شهادات معتمدة وخبرة واسعة"
  },
  {
    icon: Headphones,
    title: "دعم متواصل",
    description: "فريق دعم فني متاح على مدار الساعة لمساعدتك"
  },
  {
    icon: GraduationCap,
    title: "جميع المراحل",
    description: "نغطي جميع المراحل الدراسية من الابتدائية حتى الجامعة"
  },
  {
    icon: Globe,
    title: "تعلم من أي مكان",
    description: "احضر دروسك من المنزل أو أي مكان تفضله"
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-card relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            لماذا تختار <span className="text-primary">حصتك</span>؟
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقدم لك تجربة تعليمية فريدة ومميزة تجمع بين الجودة والراحة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-background border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
