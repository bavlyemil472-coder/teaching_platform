"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import api from "@/lib/api"

import { 
  User, 
  Mail, 
  Phone, 
  Settings, 
  LogOut, 
  BookOpen, 
  Calendar, 
  Clock,
  Award,
  Bell,
  CreditCard,
  ChevronLeft,
  Edit,
  Camera
} from "lucide-react"

export default function ProfilePage() {
  const router = useRouter()

  const [user, setUser] = useState<any>(null)
  const [dashboard, setDashboard] = useState<any>(null)

  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState("")
  const [editedPhone, setEditedPhone] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/users/dashboard/")

        setDashboard(res.data)

        const fakeUser = {
          name: "طالب",
          email: "user@email.com",
          phone: ""
        }

        setUser(fakeUser)
        setEditedName(fakeUser.name)
        setEditedPhone(fakeUser.phone)

      } catch (err) {
        router.push("/login")
      }
    }

    fetchData()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    router.push("/login")
  }

  const handleSave = () => {
    setUser({ ...user, name: editedName, phone: editedPhone })
    setIsEditing(false)
  }

  if (!user || !dashboard) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const menuItems = [
    { icon: BookOpen, label: "دوراتي", href: "#" },
    { icon: Calendar, label: "الحصص المجدولة", href: "#" },
    { icon: Clock, label: "سجل الحصص", href: "#" },
    { icon: Award, label: "الشهادات", href: "#" },
    { icon: CreditCard, label: "المدفوعات", href: "#" },
    { icon: Bell, label: "الإشعارات", href: "#" },
    { icon: Settings, label: "الإعدادات", href: "#" },
  ]

  return (
    <main className="min-h-screen bg-background">
      
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">ح</span>
            </div>
            <span className="text-foreground font-bold">أكاديمية حصتك</span>
          </Link>

          <Button variant="ghost" onClick={handleLogout}>
            <LogOut className="w-5 h-5 ml-2" />
            تسجيل الخروج
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-3 gap-8">

        <div>
          <div className="bg-card border rounded-2xl p-6 mb-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-muted-foreground">{user.email}</p>
          </div>

          <div className="bg-card border rounded-2xl">
            {menuItems.map((item, i) => (
              <Link key={i} href={item.href} className="flex justify-between p-4 border-b">
                <div className="flex gap-2">
                  <item.icon className="w-5 h-5 text-primary" />
                  {item.label}
                </div>
                <ChevronLeft />
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">

          <div className="bg-card border rounded-2xl p-6">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold">المعلومات الشخصية</h3>
              <Button onClick={() => isEditing ? handleSave() : setIsEditing(true)}>
                {isEditing ? "حفظ" : "تعديل"}
              </Button>
            </div>

            <div className="grid gap-4">
              {isEditing ? (
                <>
                  <Input value={editedName} onChange={(e) => setEditedName(e.target.value)} />
                  <Input value={editedPhone} onChange={(e) => setEditedPhone(e.target.value)} />
                </>
              ) : (
                <>
                  <p>{user.name}</p>
                  <p>{user.phone || "غير محدد"}</p>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Stat label="الحصص" value={dashboard.total_bookings} icon={BookOpen} />
            <Stat label="المتبقي" value={dashboard.remaining_bookings} icon={Clock} />
            <Stat label="الباقة" value={dashboard.subscription_plan || "لا يوجد"} icon={CreditCard} />
            <Stat label="ينتهي" value={dashboard.subscription_end || "-"} icon={Calendar} />
          </div>

          <div className="bg-card border rounded-2xl p-6">
            <h3 className="mb-4 font-bold">الحصص القادمة</h3>

            {dashboard.upcoming_sessions.map((s: any, i: number) => (
              <div key={i} className="p-3 border mb-2 rounded">
                <p>{s.teacher}</p>
                <p>{s.date} - {s.time}</p>
              </div>
            ))}

            <Button onClick={() => router.push("/teachers")} className="w-full mt-4">
              حجز حصة جديدة
            </Button>
          </div>

        </div>
      </div>
    </main>
  )
}

function Stat({ label, value, icon: Icon }: any) {
  return (
    <div className="bg-card border rounded-xl p-4 text-center">
      <Icon className="mx-auto mb-2 text-primary" />
      <p className="text-xl font-bold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}