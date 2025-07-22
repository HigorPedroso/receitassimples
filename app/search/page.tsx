'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Pagination from '@/components/Pagination';
import { Recipe } from '@/types/recipe';
import GoogleAd from '@/components/GoogleAd';

const SearchPage = () => {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/recipes`);
        const data = await response.json();
        
        const recipesArray = Array.isArray(data) ? data : [];
        
        const filteredData = recipesArray.filter((recipe: Recipe) => 
          (recipe.title?.toLowerCase() || '').includes(queryParam.toLowerCase()) ||
          (recipe.description?.toLowerCase() || '').includes(queryParam.toLowerCase())
        );
        
        const recipesWithFormatting = filteredData.map(recipe => ({
          ...recipe,
          time: `${recipe.preparationTime + recipe.cookingTime} min`,
          difficulty: translateDifficulty(recipe.difficulty)
        }));

        const sortedData = [...recipesWithFormatting].sort((a, b) => b.id - a.id);
        setRecipes(sortedData);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    }

    if (queryParam) {
      fetchData();
    } else {
      setRecipes([]);
      setIsLoading(false);
    }
  }, [queryParam]);

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [sortBy, setSortBy] = useState('newest');
  const recipesPerPage = 20;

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
      <div className="hidden md:flex justify-center my-6">
        <GoogleAd 
          slot="9073337321" 
          style={{ display: 'inline-block', width: '728px', height: '90px' }} 
          testMode={true}
        />
      </div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#ff4800]">Home</Link>
            <span>/</span>
            <span className="text-[#ff4800]">Buscar</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">
            {queryParam ? `Resultados para: ${queryParam}` : 'Buscar Receitas'}
          </h1>
          <p className="text-gray-600">
            {isLoading ? 'Buscando receitas...' : `${recipes.length} receitas encontradas`}
          </p>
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
                className={`px-2 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
                  sortBy === 'newest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                <span className="hidden md:inline">Mais recentes</span>
                <span className="md:hidden">Recentes ↓</span>
              </button>
              <button
                onClick={() => setSortBy('oldest')}
                className={`px-2 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
                  sortBy === 'oldest' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                <span className="hidden md:inline">Mais antigos</span>
                <span className="md:hidden">Antigos ↑</span>
              </button>
              <button
                onClick={() => setSortBy('a-z')}
                className={`px-2 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
                  sortBy === 'a-z' ? 'bg-[#ff4800] text-white' : 'bg-white text-[#ff4800]'
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                A-Z
              </button>
              <button
                onClick={() => setSortBy('z-a')}
                className={`px-2 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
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
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse h-[340px] md:h-[400px] flex flex-col">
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
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="flex justify-between mt-auto">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))
        ) : (
          currentRecipes.map((recipe, index) => (
            <React.Fragment key={recipe.id}>
              {/* Card de receita */}
              <Link href={`/receita/${recipe.slug}`}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group cursor-pointer h-[340px] md:h-[400px] flex flex-col">
                  <div className="relative h-32 md:h-48 flex-shrink-0">
                    <Image src={recipe.imageUrl} alt={recipe.title} fill className="object-cover" />
                  </div>
                  <div className="p-3 md:p-4 flex flex-col flex-grow">
                    <h3 className="text-base md:text-lg font-semibold text-primary group-hover:text-white transition-colors">
                      {recipe.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 group-hover:text-white/90 mb-2 md:mb-4 line-clamp-2 flex-grow">
                      {recipe.description}
                    </p>
                    <div className="flex justify-between text-xs md:text-sm text-gray-500 group-hover:text-white/90">
                      <span>{recipe.time}</span>
                      <span>{recipe.difficulty}</span>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Inserir anúncio após cada grupo de 8 receitas */}
              {(index + 1) % 8 === 0 && index < currentRecipes.length - 1 && (
                <div className="col-span-2 lg:col-span-4 flex justify-center my-6">
                  {/* Anúncio para dispositivos móveis */}
                  <div className="md:hidden">
                    <GoogleAd 
                      slot="9003170668" 
                      style={{ display: 'inline-block', width: '250px', height: '250px' }} 
                      testMode={true}
                    />
                  </div>
                  
                  {/* Anúncio para desktop */}
                  <div className="hidden md:block">
                    <GoogleAd 
                      slot="3333925485" 
                      testMode={true}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))
        )}
      </div>

      {!isLoading && recipes.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {!isLoading && recipes.length === 0 && queryParam && (
        <div className="col-span-full flex flex-col items-center justify-center py-12 md:py-20">
          <div className="w-32 h-32 md:w-48 md:h-48 mb-6 relative">
            <Image
              src="/images/chef_sad_bg.png"
              alt="Chef triste"
              fill
              className="object-contain mix-blend-multiply"
            />
          </div>
          <h3 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2 text-center">
            Nenhuma receita encontrada
          </h3>
          <p className="text-gray-500 text-center mb-6 max-w-md">
            Não encontramos nenhuma receita com {queryParam}. Tente buscar com palavras diferentes ou explore nossas categorias.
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
  );
};

export default SearchPage;