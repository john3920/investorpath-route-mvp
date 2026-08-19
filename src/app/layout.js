import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
})

export const metadata = {
  title: 'InvestorPath AI — Ваш AI-ассистент для умных инвестиций',
  description:
    'InvestorPath AI помогает находить инвестиционные идеи, анализировать компании и принимать обоснованные решения с помощью искусственного интеллекта. Получите ранний доступ.',
  openGraph: {
    title: 'InvestorPath AI — Ваш AI-ассистент для умных инвестиций',
    description:
      'InvestorPath AI помогает находить инвестиционные идеи, анализировать компании и принимать обоснованные решения с помощью искусственного интеллекта.',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'InvestorPath AI',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description:
    'AI-ассистент для частных инвесторов, который помогает находить инвестиционные идеи, анализировать компании и принимать обоснованные решения.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  author: {
    '@type': 'Organization',
    name: 'InvestorPath AI',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={inter.className}>
      <body className="bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
