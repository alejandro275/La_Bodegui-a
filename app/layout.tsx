import React from "react"
import type { Metadata } from 'next'
import { Nunito, Nunito_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Providers } from '@/components/providers'

const nunito = Nunito({ subsets: ["latin"], variable: '--font-nunito' });
const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: '--font-nunito-sans' });

export const metadata: Metadata = {
  title: 'La Bodeguiña del Otakiño | Figuras de Anime',
  description: 'Tu tienda online de figuras de anime, manga y coleccionables. Las mejores figuras al mejor precio.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${nunito.variable} ${nunitoSans.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
