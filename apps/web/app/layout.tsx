import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import '@workspace/ui/globals.css'
import { cn } from '@workspace/ui/lib/utils'

import { ThemeProvider } from '@/components/theme-provider'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Travel Services | Find your next trip',
  description:
    'Thoughtfully planned journeys to coasts, mountains, cities and islands.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        'scroll-smooth antialiased motion-reduce:scroll-auto',
        fontMono.variable,
        'font-sans',
        geist.variable
      )}
      data-scroll-behavior="smooth"
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
