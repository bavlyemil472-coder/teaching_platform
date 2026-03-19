"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { GraduationCap, Award, Users, Star } from "lucide-react"
import { useEffect, useState } from "react"
import api from "@/lib/api"

export function TeachersSection() {

  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/stats/")
        setStats(res.data)
      } catch (err) {
        console.log(err)
      }
    }

    fetchStats()
  }, [])

  const statsData = stats ? [
    { icon: GraduationCap, value: `+${stats.teachers}`, label: "معلم ومعلمة" },
    { icon: Users, value: `+${stats.students}`, label: "طالب وطالبة" },
    { icon: Award, value: `+${stats.sessions}`, label: "حصة مكتملة" },
    { icon: Star, value: stats.rating, label: "تقييم المنصة" },
  ] : []

  return (
    <section className="py-24 bg-background relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold">
                نخبة <span className="text-primary">المعلمين</span>
              </h2>
              <p className="text-muted-foreground mt-4">
                أفضل المعلمين في جميع المواد
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {statsData.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="flex items-center gap-4 p-4 bg-card rounded-xl"
                >
                  <stat.icon className="text-primary" />
                  <div>
                    <div className="font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Features */}
            <ul className="space-y-2 text-muted-foreground">
              <li>✔ معلمون معتمدون</li>
              <li>✔ خبرة عالية</li>
              <li>✔ متابعة مستمرة</li>
            </ul>
          </div>

          {/* Image */}
          <div>
            <Image
              src="/teacher.jpg"
              alt="teachers"
              width={500}
              height={500}
            />
          </div>

        </div>
      </div>
    </section>
  )
}