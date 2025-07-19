'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CategoriesSection from './CategoriesSection';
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
        className="relative max-w-6xl mx-auto px-2 md:px-4 mt-[-20px] md:mt-[-20] py-4 md:py-8 mb-8 md:mb-12"
        itemScope
        itemType="https://schema.org/ItemList"
      >
          <div className="relative group">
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
  
              <div 
                className="overflow-hidden px-2"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                role="region"
                aria-label="Carrossel de receitas"
              >
                <ul 
                  className="flex transition-transform duration-300 ease-in-out py-4"
                  style={{ transform: `translateX(-${currentIndex * (isMobile ? 100 : 33.33)}%)` }}
                  role="list"
                >
                  {loading ? (
                    [...Array(6)].map((_, index) => (
                      <li key={index} className="w-full md:w-1/3 flex-shrink-0 px-2 md:px-4" aria-hidden="true">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                          <div className="relative h-48 bg-gray-200 animate-pulse flex items-center justify-center">
                            <Image
                              src="/images/logo.png"
                              alt="Receitas Simples Logo"
                              width={64}
                              height={64}
                              className="opacity-30"
                            />
                          </div>
                          <div className="p-4">
                            <div className="h-6 bg-gray-200 rounded animate-pulse mb-4" />
                            <div className="flex justify-between mt-2">
                              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                            </div>
                          </div>
                        </div>
                      </li>
                  ))
                  ) : (
                    recipes.map((recipe) => (
                      <li key={recipe.id} className="w-full md:w-1/3 flex-shrink-0 px-2 md:px-4">
                        <article className="h-full">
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
                                  sizes={isMobile 
                                    ? "(max-width: 768px) 95vw" 
                                    : "(max-width: 768px) 95vw, (max-width: 1200px) 33vw, 400px"
                                  }
                                  priority={isMobile ? recipes.indexOf(recipe) === currentIndex : recipes.indexOf(recipe) < 3}
                                  quality={isMobile 
                                    ? recipes.indexOf(recipe) === currentIndex ? 85 : 60
                                    : recipes.indexOf(recipe) < 3 ? 85 : 75
                                  }
                                  loading={isMobile 
                                    ? recipes.indexOf(recipe) === currentIndex ? 'eager' : 'lazy'
                                    : recipes.indexOf(recipe) < 3 ? 'eager' : 'lazy'
                                  }
                                  placeholder="blur"
                                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJSEkLzYvLy0vLi44QjQ4OEQ4LjE1REpFTlZWXV5gYGBkZjhMaWxf/9j/4AALCAAIAAoBAREA/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAA/AAB//9k="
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
                  ))
                  )}
                </ul>
              </div>
  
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
  
            <div 
              className="flex justify-center space-x-2 mt-4 md:hidden"
              role="tablist"
              aria-label="Indicadores do carrossel"
            >
              {[...Array(Math.ceil(recipes.length))].map((_, index) => (
                <button
                  key={index}
                  role="tab"
                  aria-selected={currentIndex === index}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    currentIndex === index ? 'bg-[#ff4800] w-4' : 'bg-gray-600 w-2'
                  }`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
          </div>

          <GoogleAd slot="5507812628" style={{ margin: '40px 0' }} />

          <CategoriesSection />
        </section>
        </>
      );
    }
