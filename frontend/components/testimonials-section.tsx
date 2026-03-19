"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote, Star, ChevronRight, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "أم ريما",
    role: "ولية أمر",
    content: "شكراً لجهودكم أكاديمية حصتك، بنتي في مرحلة سادس ابتدائي استفادت بنتي مره وتحل واجباتها أول بأول بدون مايصعب عليها شي خاصة الرياضيات، تحياتي لكل العاملين بها",
    rating: 5,
  },
  {
    id: 2,
    name: "والد خالد",
    role: "ولي أمر",
    content: "ارسال أكاديمية حصتك رسالة بالواتساب قبل بدء الحصة بساعة خدمة ممتازة وجداً رائعة للتذكير. خدمة احترافية ومتابعة دقيقة.",
    rating: 5,
  },
  {
    id: 3,
    name: "والدة عبدالله",
    role: "ولية أمر",
    content: "ولدي استفاد وتغير مستواه الدراسي، اشتركت بباقة اللغة العربية لان ابني يعاني من اللغة العربية بسبب ابتعاثي للخارج خمس سنوات",
    rating: 5,
  },
  {
    id: 4,
    name: "والدة سلطان",
    role: "ولية أمر",
    content: "تم الاشتراك بباقة الإنجليزي للصف الأول متوسط والمعلمة كانت ممتازة ولله الحمد مستوى ابني تغير كثيراً.",
    rating: 5,
  },
  {
    id: 5,
    name: "أم ليان",
    role: "ولية أمر",
    content: "ماشاء الله المنصة جميلة وسهلة الاستخدام تم الاشتراك لابنتي بمادة الانجليزي ومادة الرياضيات ورسوم الاشتراك مغرية والدخول للحصص بالموعد المحدد نسأل الله لنا ولكم التوفيق.",
    rating: 5,
  },
  {
    id: 6,
    name: "والدة طفلين",
    role: "ولية أمر",
    content: "ومع نهاية الترم الثاني شكراً لكم فعلا ارتحت كثير وبنتي تفوقت كثير بالدرجات وزاد حماسها للمذاكره والمعلمات مره متعاونات وما ينهون الحصه الا ومتأكدين من فهمها للدرس",
    rating: 5,
  },
  {
    id: 7,
    name: "طالبة أول ثانوي",
    role: "طالبة",
    content: "تجربتي مع أكاديمية حصتك رائعة جداً بدأت قبل الاختبارات النصف الأول بأسبوع، أخذت 4 حصص مكثفة وقدرت أجيب درجة عالية والمعلمة مرة شاطرة وتوصل المعلومة بطريقة مبسطة",
    rating: 5,
  },
  {
    id: 8,
    name: "لمى",
    role: "طالبة",
    content: "ماشاء الله أكاديمية حصتك أكثر من رائعه، المعلمات جداً رائعات في شرحهم ماقد طلعت من الحصه الا وانا فاهمه الدرس ماشاء الله.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const visibleCount = 3
  const maxIndex = testimonials.length - visibleCount

  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, maxIndex])

  const goToPrev = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-secondary/20 text-secondary border-secondary/30 hover:bg-secondary/30">
            آراء العملاء
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            تقييم عملائنا
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            آراء أولياء الأمور والطلاب الذين استفادوا من خدماتنا
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrev}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-card border-border hover:bg-primary hover:text-primary-foreground rounded-full w-12 h-12 -mr-6 hidden md:flex"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-card border-border hover:bg-primary hover:text-primary-foreground rounded-full w-12 h-12 -ml-6 hidden md:flex"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          {/* Cards Container */}
          <div className="overflow-hidden mx-8">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${currentIndex * (100 / visibleCount + 2)}%)` }}
            >
              {testimonials.map((testimonial) => (
                <Card 
                  key={testimonial.id}
                  className="flex-shrink-0 w-full md:w-[calc(33.333%-1rem)] bg-card border-border hover:border-primary/30 transition-all duration-300"
                >
                  <CardContent className="p-8">
                    {/* Quote Icon */}
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                      <Quote className="w-6 h-6 text-primary" />
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-foreground leading-relaxed mb-6 text-sm">
                      {testimonial.content}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(maxIndex + 1)].map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setIsAutoPlaying(false)
                  setCurrentIndex(i)
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentIndex 
                    ? "bg-primary w-8" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
