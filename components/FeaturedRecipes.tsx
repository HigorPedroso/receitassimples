'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

interface Recipe {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  preparationTime: number;
  cookingTime: number;
  difficulty: string;
  slug: string;
  createdAt: string;  // Add createdAt to interface
}

export default function FeaturedRecipes() {
  const [loading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        // Sort by createdAt and get first 6
        const sortedRecipes = [...data]
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 9);
        setRecipes(sortedRecipes);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  // Use uma técnica de carregamento progressivo
  const optimizeImage = (url: string, index: number) => {
    // Para as primeiras imagens, mantenha alta qualidade
    if (index < 2) {
      return `${url}?quality=85&width=800`;
    }
    // Para as demais, use uma versão otimizada
    return `${url}?quality=70&width=600`;
  };

  return (
    <>
      <Script
        id="featured-recipes-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": recipes.map((recipe, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Recipe",
                "@id": `${process.env.VERCEL_URL}/receita/${recipe.slug}`,
                "name": recipe.title,
                "description": recipe.description,
                "image": recipe.imageUrl,
                "totalTime": `PT${recipe.preparationTime + recipe.cookingTime}M`,
                "recipeCategory": "Featured",
                "datePublished": recipe.createdAt,
                "recipeCuisine": "Brasileira",
                "author": {
                  "@type": "Organization",
                  "name": "Receitas Simples"
                }
              }
            }))
          })
        }}
      />
      <section 
        aria-label="Receitas em Destaque"
        className="relative w-full py-12 -mt-10"
        itemScope
        itemType="https://schema.org/ItemList"
      >
        <div className="absolute inset-0 bg-white" />
        <div className="relative max-w-6xl mx-auto px-4">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-center">Receitas em Destaque</h2>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" role="feed" aria-busy={loading}>
            {loading ? (
              [...Array(6)].map((_, index) => (
                <article key={index} className="bg-white rounded-lg shadow-md overflow-hidden" aria-hidden="true">
                  <div className="relative h-64 bg-gray-200 animate-pulse flex items-center justify-center">
                    <Image
                      src="/images/logo.png"
                      alt="Receitas Simples Logo"
                      width={80}
                      height={80}
                      className="opacity-30"
                    />
                  </div>
                  <div className="p-4">
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-3" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3 mb-3" />
                    <div className="flex justify-between mt-4">
                      <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                      <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                    </div>
                  </div>
                </article>
              ))
            ) : (
              recipes.map((recipe, index) => (
                <article key={recipe.id} className="h-full">
                  <Link 
                    href={`/receita/${recipe.slug}`}
                    className="block h-full"
                    aria-label={`Ver receita: ${recipe.title}`}
                  >
                    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group h-full">
                      <figure className="relative h-48 md:h-64">
                        <img
                          src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_${index < 2 ? 800 : 600},h_${index < 2 ? 384 : 288},c_fill,g_auto/${encodeURIComponent(recipe.imageUrl)}`}
                          alt={`Foto da receita: ${recipe.title}`}
                          className="object-cover transition-transform duration-300 group-hover:scale-105 w-full h-full absolute inset-0"
                          loading={index < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          style={{
                            objectFit: 'cover',
                            objectPosition: 'center'
                          }}
                        />
                      </figure>
                      <div className="p-4 flex flex-col h-[calc(100%-12rem)] md:h-[calc(100%-16rem)]">
                        <h3 className="text-lg md:text-xl font-semibold text-[#ff4800] group-hover:text-white transition-colors">
                          {recipe.title}
                        </h3>
                        <p className="text-gray-600 group-hover:text-white/90 mt-2 transition-colors flex-grow line-clamp-2 md:line-clamp-none">
                          {recipe.description}
                        </p>
                        <dl className="flex justify-between mt-3 md:mt-4 text-sm text-gray-500 group-hover:text-white/80 transition-colors">
                          <div>
                            <dt className="sr-only">Tempo de preparo</dt>
                            <dd>{recipe.preparationTime + recipe.cookingTime} min</dd>
                          </div>
                          <div>
                            <dt className="sr-only">Nível de dificuldade</dt>
                            <dd>{translateDifficulty(recipe.difficulty)}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </Link>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}