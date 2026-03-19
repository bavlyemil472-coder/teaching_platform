"use client"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UserPlus, Package, CreditCard, Play } from "lucide-react"
import Link from "next/link"

const steps = [
  {
    number: "01",
    title: "إنشاء حساب",
    description: "سجل حسابك خلال ثواني باستخدام البريد الإلكتروني",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "اختيار الباقة",
    description: "اختر الباقة المناسبة لك حسب عدد الحصص والمدة",
    icon: Package,
  },
  {
    number: "03",
    title: "الدفع",
    description: "ادفع بسهولة باستخدام فيزا أو فودافون كاش",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "ابدأ الحجز",
    description: "احجز حصصك وابدأ التعلم مباشرة مع المعلم",
    icon: Play,
  },
]

export function StepsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-primary">
            كيف تبدأ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ابدأ في 4 خطوات بسيطة
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            سجل، اختار، ادفع، وابدأ التعلم فورًا
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">

              {/* الخط الواصل */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-0 w-full h-0.5 bg-border -translate-x-1/2" />
              )}

              <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all">

                {/* رقم الخطوة */}
                <div className="absolute -top-4 right-8 bg-secondary text-white font-bold px-4 py-1 rounded-full text-sm">
                  {step.number}
                </div>

                {/* أيقونة */}
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* نص */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/register">
            <Button className="bg-primary text-primary-foreground px-10 py-6 text-lg">
              ابدأ الآن
            </Button>
          </Link>
        </div>

      </div>
    </section>
  )
}