import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { headers } from 'next/headers'
import './globals.css'
import Script from 'next/script'

// Dynamically import Navigation with loading fallback
const Navigation = dynamic(() => import('@/components/Navigation'), {
  ssr: true,
  loading: () => <div className="h-16 bg-white shadow-sm"></div>
})

// Optimize font loading
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true 
})

// Move footer to a separate component
const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: true
})

export const metadata: Metadata = {
  title: 'Receitas Simples - Fácil e deliciosas receitas',
  description: 'Encontre receitas rápidas e fáceis para café da manhã, almoço, jantar e sobremesas. Praticidade e sabor para o seu dia a dia na cozinha!',
  keywords: [
    'receitas simples',
    'receitas fáceis',
    'receitas rápidas',
    'receitas caseiras',
    'receitas práticas',
    'receitas saudáveis',
    'receitas brasileiras',
    'café da manhã',
    'almoço',
    'jantar',
    'sobremesas',
    'culinária',
    'cozinha',
    'gastronomia'
  ].join(', '),
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  other: {
    'p:domain_verify': '87a2a3bae59850442edd89dbb3ec6f7e',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') || '';
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <html lang="pt-br">
      <head>
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `
          }}
        />
      </head>
      <body className={`${inter.className} bg-site`}>
        {!isAdminRoute && <Navigation />}
        <main className={`${!isAdminRoute ? 'max-w-6xl mx-auto px-4 py-8' : ''}`}>
          {children}
        </main>
        {!isAdminRoute && <Footer />}
      </body>
    </html>
  )
}
