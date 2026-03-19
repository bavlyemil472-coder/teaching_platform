"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X, User, LogIn, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("access_token")
    setIsLoggedIn(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    setIsLoggedIn(false)
    router.push("/")
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-28%20at%206.24.35%20AM-fH8jsh1kXGmENEgaS6zrr6lfSFWGgF.jpeg"
              alt="أكاديمية حصتك"
              width={140}
              height={60}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary">الرئيسية</Link>
            <Link href="#features" className="text-muted-foreground hover:text-primary">المميزات</Link>
            <Link href="#packages" className="text-muted-foreground hover:text-primary">الباقات</Link>
            <Link href="#contact" className="text-muted-foreground hover:text-primary">تواصل معنا</Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">

            {isLoggedIn ? (
              <>
                <Link href="/profile">
                  <Button variant="ghost">
                    <User className="w-4 h-4 ml-2" />
                    حسابي
                  </Button>
                </Link>

                <Button
                  onClick={handleLogout}
                  variant="destructive"
                >
                  <LogOut className="w-4 h-4 ml-2" />
                  تسجيل الخروج
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">
                    <LogIn className="w-4 h-4 ml-2" />
                    تسجيل الدخول
                  </Button>
                </Link>

                <Link href="/register">
                  <Button className="bg-primary">
                    <User className="w-4 h-4 ml-2" />
                    إنشاء حساب
                  </Button>
                </Link>
              </>
            )}

          </div>

          {/* Mobile Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">

              <Link href="/">الرئيسية</Link>
              <Link href="#features">المميزات</Link>
              <Link href="#packages">الباقات</Link>
              <Link href="#contact">تواصل معنا</Link>

              <div className="pt-4 border-t flex flex-col gap-2">

                {isLoggedIn ? (
                  <>
                    <Link href="/profile">
                      <Button className="w-full">حسابي</Button>
                    </Link>

                    <Button onClick={handleLogout} variant="destructive">
                      تسجيل الخروج
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/login">
                      <Button variant="ghost" className="w-full">
                        تسجيل الدخول
                      </Button>
                    </Link>

                    <Link href="/register">
                      <Button className="w-full bg-primary">
                        إنشاء حساب
                      </Button>
                    </Link>
                  </>
                )}

              </div>
            </div>
          </div>
        )}

      </div>
    </nav>
  )
}