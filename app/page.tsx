import Image from 'next/image'
import Link from 'next/link'
import CategoriesSection from '@/components/CategoriesSection';
import FeaturedRecipes from '@/components/FeaturedRecipes';
import RecipeCarousel from '@/components/RecipeCarousel';

const categories = [
  {
    id: 'massas',
    title: 'Massas',
    description: 'Deliciosas receitas de massas',
    image: '/images/pasta-category.jpg'
  },
  {
    id: 'sobremesas',
    title: 'Sobremesas',
    description: 'Sobremesas irresistíveis',
    image: '/images/dessert-category.jpg'
  },
  {
    id: 'carnes',
    title: 'Carnes',
    description: 'Receitas saborosas com carnes',
    image: '/images/meat-category.jpg'
  }
];

export default function Home() {
  return (
    <>
      <RecipeCarousel />
      <FeaturedRecipes />
      <div className="bg-white pb-12 text-center">
        <Link 
          href="/recipes" 
          className="inline-block px-8 py-3 bg-[#ff4800] text-white font-semibold rounded-full hover:bg-[#e63f00] transform hover:scale-105 transition-all duration-300 shadow-md"
        >
          Ver todas as receitas
        </Link>
      </div>
    </>
  );
}
