import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import './globals.css'
import Link from 'next/link'
import { headers } from 'next/headers'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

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
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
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
        {!isAdminRoute && (
          <footer className="bg-[#ff4800]">
            <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
              <div className="flex flex-col items-center space-y-4 md:space-y-6">
                <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-8">
                  <Link href="/privacidade" className="text-white hover:text-[#FFEB3B] transition-colors text-sm md:text-base py-2">
                    Política de Privacidade
                  </Link>
                  <Link href="/contato" className="text-white hover:text-[#FFEB3B] transition-colors text-sm md:text-base py-2">
                    Entre em contato
                  </Link>
                  <Link href="/quem-somos" className="text-white hover:text-[#FFEB3B] transition-colors text-sm md:text-base py-2">
                    Quem somos nós
                  </Link>
                </div>
                <p className="text-center text-white text-sm md:text-base px-4">
                  © 2025 Receitas Simples. Todos os direitos reservados.
                </p>
              </div>
            </div>
          </footer>
        )}
      </body>
    </html>
  )
}
