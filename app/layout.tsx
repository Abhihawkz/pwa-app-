import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/auth/auth-provider'
import { CartProvider } from '@/components/cart/cart-provider'
import { Toaster } from '@/components/ui/toaster'
import { ServiceWorkerRegistration } from '@/components/pwa/service-worker-registration'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FoodieExpress - Food Delivery App',
  description: 'Order your favorite food from local restaurants',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon-192x192.png',
    apple: '/icon-192x192.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FoodieExpress',
  },
    generator: 'v0.dev'
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#f97316',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster />
            <ServiceWorkerRegistration />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
