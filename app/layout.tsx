import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IBI Laundry App',
  description: 'Logistica lavanderia — Foro Italico IBI 2026',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  )
}
