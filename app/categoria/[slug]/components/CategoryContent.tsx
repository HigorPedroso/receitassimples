'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Pagination from '@/components/Pagination';
import { Category } from '@/types/recipe';

export default function CategoryContent({ params }: { params: { slug: string } }) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const recipesPerPage = 20;

  interface Recipe {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    time: string;
    difficulty: string;
    slug: string;
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/categories/${params.slug}`);
        const data = await response.json();
        if (data.length > 0) {
          setCategory(data[0].category);
          const recipesWithSlugs = data.map((recipe: Recipe) => ({
            ...recipe,
          }));
          const sortedData = [...recipesWithSlugs].sort((a, b) => b.id - a.id);
          setRecipes(sortedData);
        }
        setIsLoading(false);
      } catch (error) {
        console.error('Error:', error);
        setIsLoading(false);
      }
    }

    fetchData();
  }, [params.slug]);

  const sortRecipes = (recipes: Recipe[]) => {
    switch (sortBy) {
      case 'newest':
        return [...recipes].sort((a, b) => Number(b.id) - Number(a.id));
      case 'oldest':
        return [...recipes].sort((a, b) => Number(a.id) - Number(b.id));
      case 'a-z':
        return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
      case 'z-a':
        return [...recipes].sort((a, b) => b.title.localeCompare(a.title));
      default:
        return recipes;
    }
  };

  const sortedRecipes = sortRecipes(recipes);
  const totalPages = Math.ceil(sortedRecipes.length / recipesPerPage);
  const startIndex = (currentPage - 1) * recipesPerPage;
  const currentRecipes = sortedRecipes.slice(startIndex, startIndex + recipesPerPage);

  return (
    <div className="max-w-7xl mx-auto py-4 md:py-8 px-2 md:px-4">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6 md:mb-8">
        <div>
          {isLoading || !category ? (
            <>
              <div className="h-8 md:h-10 w-48 md:w-64 bg-gray-200 rounded-lg mb-4 animate-pulse"></div>
              <div className="h-4 w-1/2 bg-gray-200 rounded-lg animate-pulse"></div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-2">
                <Link href="/" className="hover:text-[#ff4800]">Home</Link>
                <span>/</span>
                <Link href="/categories" className="hover:text-[#ff4800]">Categorias</Link>
                <span>/</span>
                <span className="text-[#ff4800]">{category.name}</span>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">{category.name}</h1>
              <p className="text-sm md:text-base text-gray-600">Receitas da categoria</p>
            </>
          )}
        </div>
        
        <div className="grid grid-cols-2 md:flex gap-2 w-full md:w-auto">
          {isLoading ? (
            <>
              <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
            </>
          ) : (
            <>
              <button
                onClick={() => setSortBy('newest')}
                className={`px-3 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
                  sortBy === 'newest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                Mais recentes ↓
              </button>
              <button
                onClick={() => setSortBy('oldest')}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === 'oldest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                Mais antigos ↑
              </button>
              <button
                onClick={() => setSortBy('a-z')}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === 'a-z' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                A-Z
              </button>
              <button
                onClick={() => setSortBy('z-a')}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === 'z-a' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                Z-A
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {isLoading ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse min-h-[320px] md:h-[380px] flex flex-col">
              <div className="h-32 md:h-48 bg-gray-200 flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="Receitas Simples Logo"
                  width={80}
                  height={80}
                  className="opacity-30"
                />
              </div>
              <div className="p-4 space-y-3 flex-grow">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                <div className="hidden md:block h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="flex space-x-4 mt-auto">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))
        ) : currentRecipes.length > 0 ? (
          currentRecipes.map((recipe: Recipe) => (
            <Link href={`/receita/${recipe.slug}`} key={recipe.id}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group cursor-pointer min-h-[320px] md:h-[380px] flex flex-col">
                <div className="relative h-32 md:h-48 flex-shrink-0">
                  <Image src={recipe.imageUrl} alt={recipe.title} fill className="object-cover" />
                </div>
                <div className="p-3 md:p-4 flex flex-col flex-grow">
                  <h3 className="text-base md:text-lg font-semibold text-primary group-hover:text-white transition-colors md:line-clamp-2">
                    {recipe.title}
                  </h3>
                  <p className="hidden md:block text-sm text-gray-600 group-hover:text-white/90 mb-2 line-clamp-1 flex-grow">
                    {recipe.description}
                  </p>
                  <div className="flex justify-between text-xs md:text-sm text-gray-500 group-hover:text-white/90 mt-auto">
                    <span>{recipe.time}</span>
                    <span>{recipe.difficulty}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12 md:py-20">
            <div className="w-24 h-24 md:w-32 md:h-32 mb-6 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5c2.25 0 4.5.75 6.75 2.25.75.75 1.5 1.5 2.25 2.25.75.75 1.5 1.5 2.25 2.25.75.75 1.5 1.5 2.25 2.25M3 4.5C5.25 4.5 7.5 5.25 9.75 6.75c.75.75 1.5 1.5 2.25 2.25.75.75 1.5 1.5 2.25 2.25.75.75 1.5 1.5 2.25 2.25M12 15c-1.5 0-3-.3-4.5-.9-1.2-.6-2.25-1.35-3.15-2.25-.9-.9-1.65-1.95-2.25-3.15-.6-1.5-.9-3-.9-4.5m0 9c0-1.5.3-3 .9-4.5.6-1.2 1.35-2.25 2.25-3.15.9-.9 1.95-1.65 3.15-2.25 1.5-.6 3-.9 4.5-.9m9 0c0 1.5-.3 3-.9 4.5-.6 1.2-1.35 2.25-2.25 3.15-.9.9-1.95 1.65-3.15 2.25-1.5.6-3 .9-4.5.9" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2 text-center">
              Nenhuma receita encontrada
            </h3>
            <p className="text-gray-500 text-center mb-6 max-w-md">
              Não encontramos nenhuma receita nesta categoria no momento. Tente novamente mais tarde ou explore outras categorias.
            </p>
            <Link 
              href="/"
              className="px-6 py-3 bg-[#ff4800] text-white rounded-full hover:bg-[#ff4800]/90 transition-colors"
            >
              Voltar para a página inicial
            </Link>
          </div>
        )}
      </div>

      {!isLoading && currentRecipes.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}