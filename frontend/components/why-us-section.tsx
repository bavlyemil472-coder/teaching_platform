"use client"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Banknote, Eye, Clock, GraduationCap, Award, Sparkles } from "lucide-react"

const reasons = [
  {
    icon: Banknote,
    title: "السعر",
    description: "باقات بأسعار مناسبة للجميع مع خيارات متعددة تناسب ميزانيتك",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: Eye,
    title: "إشراف",
    description: "فريق إشرافي وأكاديمي لتقييم مستوى تقديم الخدمات ومعالجة ملاحظات الطلاب والطالبات",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Clock,
    title: "الوقت",
    description: "مرونة في اختيار وقت الحصص وتغيير المعلم الخاص وبشكل فوري",
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    icon: GraduationCap,
    title: "التدريس",
    description: "شرح الدروس والتسميع والمساعدة في حل الواجبات وإعداد البحوث والمطويات والتدريب على الاختبارات",
    color: "from-purple-500/20 to-purple-500/5",
  },
  {
    icon: Award,
    title: "الجودة",
    description: "معلمين ومعلمات حاصلين على الشهادات العلمية التي تمكنهم من تقديم الدروس الخصوصية",
    color: "from-rose-500/20 to-rose-500/5",
  },
  {
    icon: Sparkles,
    title: "التميز",
    description: "نقدم تجربة تعليمية فريدة تجمع بين الجودة والاحترافية والمتابعة المستمرة",
    color: "from-cyan-500/20 to-cyan-500/5",
  },
]

export function WhyUsSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-secondary/20 text-secondary border-secondary/30 hover:bg-secondary/30">
            لماذا نحن
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            لماذا أكاديمية حصتك الأفضل
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            نقدم لكم أفضل تجربة تعليمية مع معلمين ومعلمات على أعلى مستوى من الكفاءة
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Card 
              key={index}
              className="group bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 overflow-hidden"
            >
              <CardContent className="p-8 relative">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                    <reason.icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
