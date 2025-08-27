import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Api Sandbox Playground',
  description: 'Created by Sumendra Manandhar',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
