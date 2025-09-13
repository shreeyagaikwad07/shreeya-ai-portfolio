import type { Metadata } from 'next'
import { Inter, Poppins, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: 'Shreeya Pankaj Gaikwad - AI Specialist & Full Stack Developer',
  description: 'Dynamic AI enthusiast and project manager with expertise in AI optimization, full-stack development, and blockchain solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} font-poppins antialiased`}>
        <div className="min-h-screen gradient-bg neural-network">
          {children}
        </div>
      </body>
    </html>
  )
}