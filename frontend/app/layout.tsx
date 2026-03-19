// app/layout.tsx
import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import './globals.css'

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: '--font-cairo',
  display: 'swap',
});

const tajawal = Tajawal({ 
  subsets: ["arabic", "latin"],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

// Metadata Server-only
export const metadata: Metadata = {
  title: 'أكاديمية حصتك | تعلم من مكانك',
  description: 'منصة تعليمية متكاملة توفر دروس خصوصية مباشرة عن بعد مع أفضل المعلمين',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${tajawal.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}