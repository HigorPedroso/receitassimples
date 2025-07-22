import Link from 'next/link';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import FeaturedRecipes from '@/components/FeaturedRecipes';

// Importe o componente RecipeCarousel normalmente para manter sua prioridade
// mas carregue-o dentro de um Suspense para não bloquear a renderização
import RecipeCarousel from '@/components/RecipeCarousel';

// Carregue anúncios de forma lazy
const GoogleAd = dynamic(() => import('@/components/GoogleAd'), {
  ssr: false // Evita que os anúncios bloqueiem o SSR
});

export default function Home() {
  return (
    <>
      {/* Suspense para evitar bloqueio do RecipeCarousel durante a carga */}
      <Suspense>
        <RecipeCarousel />
      </Suspense>
      
      {/* Anúncios carregados apenas após o conteúdo principal */}
      <div className="mt-8">
        <GoogleAd slot="5507812628" style={{ margin: '10px 0' }} />
      </div>
      
      {/* FeaturedRecipes já tem seu próprio skeleton e é o conteúdo principal */}
      <FeaturedRecipes />
      
      <div className="bg-white pb-12 text-center">
        <Link 
          href="/receitas" 
          className="inline-block px-8 py-3 bg-[#ff4800] text-white font-semibold rounded-full hover:bg-[#e63f00] transform hover:scale-105 transition-all duration-300 shadow-md"
        >
          Ver todas as receitas
        </Link>
      </div>
      
      {/* Segundo anúncio também carregado de forma lazy */}
      <GoogleAd slot="4749264723" style={{ margin: '10px 0' }} />
    </>
  );
}
