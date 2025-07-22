import Link from 'next/link';
import { Suspense } from 'react';
import FeaturedRecipes from '@/components/FeaturedRecipes';
import RecipeCarousel from '@/components/RecipeCarousel';
import AdContainer from '@/components/AdContainer';

export default function Home() {
  return (
    <>
      {/* Suspense para evitar bloqueio do RecipeCarousel durante a carga */}
      <Suspense>
        <RecipeCarousel />
      </Suspense>
      
      {/* Anúncios carregados através do componente client */}
      <div className="mt-8">
        <AdContainer slot="5507812628" style={{ margin: '10px 0' }} />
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
      
      {/* Segundo anúncio também usando o componente client */}
      <AdContainer slot="4749264723" style={{ margin: '10px 0' }} />
    </>
  );
}
