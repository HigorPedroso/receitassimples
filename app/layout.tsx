import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import './globals.css'
import Link from 'next/link'
import { headers } from 'next/headers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Receitas Simples - Easy and Delicious Recipes',
  description: 'Discover quick and simple recipes for breakfast, lunch, dinner, and desserts.',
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
    <html lang="en">
      <body className={`${inter.className} bg-site`}>
        {!isAdminRoute && <Navigation />}
        <main className={`${!isAdminRoute ? 'max-w-6xl mx-auto px-4 py-8' : ''}`}>
          {children}
        </main>
        {!isAdminRoute && (
          <footer className="bg-[#ff4800]">
            <div className="max-w-6xl mx-auto px-4 py-8">
              <div className="flex flex-col items-center space-y-6">
                <div className="flex space-x-8">
                  <Link href="/privacidade" className="text-white hover:text-[#FFEB3B] transition-colors">
                    Política de Privacidade
                  </Link>
                  <Link href="/contato" className="text-white hover:text-[#FFEB3B] transition-colors">
                    Entre em contato
                  </Link>
                  <Link href="/quem-somos" className="text-white hover:text-[#FFEB3B] transition-colors">
                    Quem somos nós
                  </Link>
                </div>
                <p className="text-center text-white">© 2025 Receitas Simples. Todos os direitos reservados.</p>
              </div>
            </div>
          </footer>
        )}
      </body>
    </html>
  )
}
