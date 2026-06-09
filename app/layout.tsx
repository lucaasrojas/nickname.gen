import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'nickname.gen — cute & corrupted',
  description: 'Generate cute, techy, androgynous handles for any platform.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
