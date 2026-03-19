"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Users } from "lucide-react"
import Link from "next/link"
import api from "@/lib/api"
import { useRouter } from "next/navigation"

export function PackagesSection() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await api.get("/subscriptions/")
        setPlans(res.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }

    fetchPlans()
  }, [])

  const handleSubscribe = async (planId: number) => {
    const token = localStorage.getItem("access")

    if (!token) {
      router.push("/login")
      return
    }

    try {
      const res = await api.post("/subscriptions/subscribe/", {
        plan: planId,
        payment_method: "card" // أو wallet
      })

      // تحويل لصفحة الدفع
      window.location.href = res.data.payment_url

    } catch (err) {
      console.log(err)
      alert("حصل خطأ أثناء الاشتراك")
    }
  }

  if (loading) {
    return (
      <section className="py-24 text-center">
        <p>جاري تحميل الباقات...</p>
      </section>
    )
  }

  return (
    <section id="packages" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">

        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-primary">
            الباقات والأسعار
          </Badge>
          <h2 className="text-4xl font-bold mb-6">
            اختر الباقة المناسبة
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan: any) => (
            <Card key={plan.id} className="p-6">
              <CardContent>

                <h3 className="text-xl font-bold mb-4">
                  {plan.name}
                </h3>

                <p className="text-muted-foreground mb-4">
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-3xl font-bold text-primary">
                    {plan.price} جنيه
                  </span>
                </div>

                <ul className="mb-6 space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    {plan.max_bookings} حصة
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    {plan.duration_days} يوم
                  </li>
                </ul>

                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  className="w-full bg-primary"
                >
                  اشترك الآن
                </Button>

              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-card border rounded-2xl px-8 py-4">
            <Users className="w-6 h-6 text-primary" />
            <span>
              أكثر من <span className="font-bold text-primary">5000+</span> طالب
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}