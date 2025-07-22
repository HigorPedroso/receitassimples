'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

interface Recipe {
  id: number;
  title: string;
  slug: string;
  imageUrl: string;
  preparationTime: number;
  cookingTime: number;
  difficulty: string;
}

export default function RecipeCarousel() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef<HTMLUListElement>(null);
  
  // Detectar tamanho da tela
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Buscar receitas
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch('/api/recipes');
        if (!response.ok) throw new Error('Failed to fetch recipes');
        const data = await response.json();
        const shuffledRecipes = [...data]
          .sort(() => Math.random() - 0.5)
          .slice(0, 6);
        setRecipes(shuffledRecipes);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
    };

    fetchRecipes();
  }, []);

  // Aplicar transformação quando o índice muda
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = `translateX(-${currentIndex * (isMobile ? 100 : 33.33)}%)`;
    }
  }, [currentIndex, isMobile]);

  const slidesPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile ? totalSlides - 1 : totalSlides - slidesPerView;
      const nextIndex = prevIndex + 1;
      return nextIndex > maxIndex ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile ? totalSlides - 1 : totalSlides - slidesPerView;
      const nextIndex = prevIndex - 1;
      return nextIndex < 0 ? maxIndex : nextIndex;
    });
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

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil'
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  const totalSlides = recipes.length;

  return (
    <>
      <Script
        id="recipe-carousel-schema"
        type="application/ld+json"
        strategy="afterInteractive"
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
          {/* Controles de navegação */}
          <nav aria-label="Navegação do carrossel">
            <button 
              onClick={prevSlide}
              aria-label="Receita anterior"
              className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 md:bg-white shadow-lg hover:bg-primary/10 p-2 md:p-3 rounded-full transition-all duration-200 border border-primary"
            >
              <svg className="w-6 h-6 md:w-8 md:h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button 
              onClick={nextSlide}
              aria-label="Próxima receita"
              className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 md:bg-white shadow-lg hover:bg-primary/10 p-2 md:p-3 rounded-full transition-all duration-200 border border-primary"
            >
              <svg className="w-6 h-6 md:w-8 md:h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </nav>
          
          <div className="overflow-hidden px-2">
            <ul 
              ref={carouselRef}
              className="flex gap-4 md:gap-6 transition-transform duration-300 ease-in-out h-full"
              role="list"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {recipes.map((recipe, index) => (
                <li 
                  key={recipe.id} 
                  className="w-full md:w-[calc(33.33%-1rem)] shrink-0 flex"
                >
                  <article className="w-full flex flex-col h-full">
                    <Link 
                      href={`/receita/${recipe.slug}`}
                      className="block h-full flex flex-col"
                      aria-label={`Ver receita de ${recipe.title}`}
                    >
                      <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all cursor-pointer h-full flex flex-col md:hover:scale-105 md:hover:bg-[#ff4800] md:[&:hover_*]:text-white">
                        <figure className="relative h-48 md:h-56 shrink-0">
                          <Image
                            src={recipe.imageUrl || '/images/default-recipe.jpg'}
                            alt={`Foto da receita: ${recipe.title}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 95vw, (max-width: 1200px) 33vw, 400px"
                            priority={index === 0}
                            loading={index < 3 ? 'eager' : 'lazy'} 
                            quality={index < 3 ? 85 : 65}
                          />
                        </figure>
                        <div className="p-4 flex flex-col flex-1 justify-between">
                          <h3 className="text-lg font-semibold text-primary transition-colors mb-2 line-clamp-2">
                            {recipe.title}
                          </h3>
                          <dl className="flex justify-between mt-auto text-sm text-gray-600">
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
      </section>
    </>
  );
}
