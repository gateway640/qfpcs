import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono, Noto_Sans_Telugu } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const notoSansTelugu = Noto_Sans_Telugu({ subsets: ['telugu'], variable: '--font-noto-sans-telugu' })

export const metadata: Metadata = {
  title: 'QFPCS | Pest Control & Fumigation Services in Kakinada',
  description: 'QFPCS provides pest control, fumigation, and termite protection services in Kakinada and key port locations across India.',
  generator: 'v0.app',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xfyIhiHs3VxGhfmHdtr8JNE5M5Sqvf.png',
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xfyIhiHs3VxGhfmHdtr8JNE5M5Sqvf.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f7fc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} ${notoSansTelugu.variable} antialiased font-sans`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
