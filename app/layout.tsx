import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Italian Pop-Up Café Stockholm | Where Espresso Meets Fika',
  description: 'Experience authentic Italian coffee culture in Stockholm. A limited-time fusion of Italian espresso tradition and Swedish fika ritual. Spring 2026.',
  keywords: 'Italian café Stockholm, espresso Stockholm, fika, coffee pop-up, Italian coffee culture',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
