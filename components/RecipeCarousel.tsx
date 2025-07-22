'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ClientCarouselControls from './ClientCarouselControls';
import Script from 'next/script';
import GoogleAd from './GoogleAd';

interface Recipe {
  id: number;
  title: string;
  slug: string;  // Add slug to interface
  imageUrl: string;
  preparationTime: number;
  cookingTime: number;
  difficulty: string;
}

export default function RecipeCarousel() {
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
      setIsMobile(window.innerWidth < 768);
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768);
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        // Shuffle and limit to 6 recipes
        const shuffledRecipes = [...data]
          .sort(() => Math.random() - 0.5)
          .slice(0, 6);
        setRecipes(shuffledRecipes);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const slidesPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile ? recipes.length - 1 : recipes.length - slidesPerView;
      const nextIndex = prevIndex + 1;
      return nextIndex > maxIndex ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile ? recipes.length - 1 : recipes.length - slidesPerView;
      const nextIndex = prevIndex - 1;
      return nextIndex < 0 ? maxIndex : nextIndex;
    });
  };

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }
    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  return (
    <>
      <Script
        id="recipe-carousel-schema"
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
                "image": recipe.imageUrl || '/images/default-recipe.jpg',
                "totalTime": `PT${recipe.preparationTime + recipe.cookingTime}M`,
                "recipeCategory": "Featured",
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
        className="relative max-w-6xl mx-auto px-2 md:px-4 py-4 md:py-8 mb-8 md:mb-12"
        itemScope
        itemType="https://schema.org/ItemList"
      >
          <div className="relative overflow-hidden">
            {/* O controle do carrossel será via client component separado */}
            <ClientCarouselControls totalSlides={recipes.length} />
            
            <div className="overflow-hidden px-2">
              <ul 
                className="flex md:flex-wrap gap-4 md:gap-6"
                role="list"
              >
                {recipes.map((recipe, index) => (
                  <li 
                    key={recipe.id} 
                    className="w-full md:w-[calc(33.33%-1rem)] shrink-0 flex"
                  >
                    <article className="w-full">
                      <Link 
                        href={`/receita/${recipe.slug}`}
                        className="block h-full"
                        aria-label={`Ver receita de ${recipe.title}`}
                      >
                        <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all cursor-pointer h-full flex flex-col md:hover:scale-105 md:hover:bg-[#ff4800] md:[&:hover_*]:text-white">
                          <figure className="relative h-48 md:h-56">
                            <Image
                              src={recipe.imageUrl || '/images/default-recipe.jpg'}
                              alt={`Foto da receita: ${recipe.title}`}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 95vw, (max-width: 1200px) 33vw, 400px"
                              priority={index === 0} // Apenas a primeira com prioridade alta
                              loading={index < 3 ? 'eager' : 'lazy'} 
                              quality={index < 3 ? 85 : 65}
                            />
                          </figure>
                          <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-lg font-semibold text-primary transition-colors mb-auto">
                              {recipe.title}
                            </h3>
                            <dl className="flex justify-between mt-2 text-sm text-gray-600">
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
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* ⚠️ Importante: Remover anúncios do componente principal */}
          {/* CategoriesSection também seria melhor mover para fora ou carregá-lo separadamente */}
        </section>
        </>
      );
    }
