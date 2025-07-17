import Link from 'next/link'
import FeaturedRecipes from '@/components/FeaturedRecipes';
import RecipeCarousel from '@/components/RecipeCarousel';
import AdBlock from '@/components/AdBlock';

export default function Home() {
  return (
    <>
      <RecipeCarousel />
      <AdBlock />
      <FeaturedRecipes />
      <div className="bg-white pb-12 text-center">
        <Link 
          href="/receitas" 
          className="inline-block px-8 py-3 bg-[#ff4800] text-white font-semibold rounded-full hover:bg-[#e63f00] transform hover:scale-105 transition-all duration-300 shadow-md"
        >
          Ver todas as receitas
        </Link>
      </div>
    </>
  );
}
