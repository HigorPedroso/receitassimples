import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { headers } from 'next/headers'
import './globals.css'
import Script from 'next/script'
import ClientLayout from '@/components/ClientLayout'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  weight: ['400', '500', '600', '700']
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
        <meta name="google-adsense-account" content="ca-pub-7861501292446252" />
        
        {/* Preconnect para recursos críticos */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        
        {/* Preload da font crítica */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
          as="style"
        />
        
        {/* Google Analytics - mantém usando o Script do Next.js */}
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
        
        {/* AdSense - usando HTML puro em vez do componente Script */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7861501292446252"
          crossOrigin="anonymous"
        ></script>
        
      </head>
      <body className={`${inter.className} bg-site min-h-screen flex flex-col`}>
        <ClientLayout isAdminRoute={isAdminRoute}>
          {children}
        </ClientLayout>

        {/* Script de inicialização do AdSense */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (adsbygoogle = window.adsbygoogle || []).push({});
            `
          }}
        ></script>

        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-white focus:text-blue-600"
        >
          Pular para o conteúdo principal
        </a>
      </body>
    </html>
  )
}
