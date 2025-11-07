import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Eje 360 | Volante Inmobiliario',
  description: 'Dise?a un volante fresco y confiable para compra/venta de inmuebles de Eje 360',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
  openGraph: {
    title: 'Eje 360 | Volante Inmobiliario',
    description: 'Dise?a un volante fresco y confiable para compra/venta de inmuebles',
    url: 'https://agentic-594e5ed6.vercel.app',
    siteName: 'Eje 360',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
    type: 'website'
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
