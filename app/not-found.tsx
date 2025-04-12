import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="w-32 h-32 md:w-48 md:h-48 mb-6 relative">
        <Image
          src="/images/chef_sad_bg.png"
          alt="Chef triste"
          fill
          className="object-contain mix-blend-multiply"
        />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 text-center">
        404
      </h1>
      
      <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4 text-center">
        Página não encontrada
      </h2>
      
      <p className="text-gray-500 text-center mb-8 max-w-md">
        Ops! Parece que esta página não existe ou foi removida. 
        Que tal explorar nossas deliciosas receitas?
      </p>
      
      <div className="flex flex-col md:flex-row gap-4">
        <Link 
          href="/"
          className="px-6 py-3 bg-[#ff4800] text-white rounded-full hover:bg-[#ff4800]/90 transition-colors text-center"
        >
          Página inicial
        </Link>
        
        <Link 
          href="/search"
          className="px-6 py-3 border-2 border-[#ff4800] text-[#ff4800] rounded-full hover:bg-[#ff4800] hover:text-white transition-colors text-center"
        >
          Buscar receitas
        </Link>
      </div>
    </div>
  );
}