import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Jointly - Couples Budgeting Made Simple',
  description: 'The modern budgeting app designed for couples. Track shared expenses, manage personal spending, and reach your financial goals together.',
  keywords: 'couples budget, shared finances, budget app, expense tracker, couples finance, money management',
  authors: [{ name: 'Jointly' }],
  openGraph: {
    title: 'Jointly - Couples Budgeting Made Simple',
    description: 'The modern budgeting app designed for couples. Track shared expenses, manage personal spending, and reach your financial goals together.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jointly - Couples Budgeting Made Simple',
    description: 'The modern budgeting app designed for couples.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-cream-100 text-ink-900 antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
