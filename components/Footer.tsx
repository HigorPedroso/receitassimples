import Link from 'next/link';

export default function Footer() {
  return (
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
  );
}