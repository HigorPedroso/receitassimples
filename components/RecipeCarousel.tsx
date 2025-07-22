"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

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
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isMobile, setIsMobile] = useState(true);

  // Referência para o primeiro slide visível
  const firstSlideRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Buscar receitas com alta prioridade
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        // Adicionar prioridade alta à solicitação da API
        const response = await fetch("/api/recipes", {
          priority: "high",
        });
        if (!response.ok) throw new Error("Failed to fetch recipes");
        const data = await response.json();
        const shuffledRecipes = [...data]
          .sort(() => Math.random() - 0.5)
          .slice(0, 6);
        setRecipes(shuffledRecipes);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching recipes:", error);
        setLoading(false);
      }
    };

    fetchRecipes();

    // Pré-carregar a primeira imagem
    const img = document.createElement("img");
    img.src = "/images/default-recipe.jpg";

    // Definição correta do fetchPriority sem criar uma interface personalizada
    if ("fetchPriority" in HTMLImageElement.prototype || true) {
      // TypeScript não reconhece fetchPriority no tipo padrão, então usamos uma assertiva de tipo
      (
        img as HTMLImageElement & { fetchPriority: "high" | "low" | "auto" }
      ).fetchPriority = "high";
    }

    // Adicionar a imagem ao DOM temporariamente para garantir o carregamento
    document.head.appendChild(img);
    img.onload = () => {
      document.head.removeChild(img);
    };
  }, []);

  const slidesPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile
        ? recipes.length - 1
        : recipes.length - slidesPerView;
      const nextIndex = prevIndex + 1;
      return nextIndex > maxIndex ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = isMobile
        ? recipes.length - 1
        : recipes.length - slidesPerView;
      const nextIndex = prevIndex - 1;
      return nextIndex < 0 ? maxIndex : nextIndex;
    });
  };

  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      easy: "Fácil",
      medium: "Médio",
      hard: "Difícil",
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
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: recipes.map((recipe, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Recipe",
                "@id": `${process.env.VERCEL_URL}/receita/${recipe.slug}`,
                name: recipe.title,
                image: recipe.imageUrl || "/images/default-recipe.jpg",
                totalTime: `PT${recipe.preparationTime + recipe.cookingTime}M`,
                recipeCategory: "Featured",
                recipeCuisine: "Brasileira",
                author: {
                  "@type": "Organization",
                  name: "Receitas Simples",
                },
              },
            })),
          }),
        }}
      />
      <section
        aria-label="Receitas em Destaque"
        className="relative max-w-6xl mx-auto px-2 md:px-4 py-4 md:py-8 mb-8 md:mb-12"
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
              <svg
                className="w-6 h-6 md:w-8 md:h-8 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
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
                style={{
                  transform: `translateX(-${
                    currentIndex * (isMobile ? 100 : 33.33)
                  }%)`,
                }}
                role="list"
              >
                {loading
                  ? // Estado de carregamento com primeira imagem otimizada para LCP
                    [...Array(3)].map((_, index) => (
                      <li
                        key={index}
                        className="w-full md:w-1/3 flex-shrink-0 px-2 md:px-4"
                        aria-hidden="true"
                        ref={index === 0 ? firstSlideRef : null} // Referência ao primeiro slide
                      >
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                          {/* <div className="relative h-48 bg-gray-200 animate-pulse flex items-center justify-center">
                            <Image
                              src="/images/logo.png"
                              alt="Receitas Simples Logo"
                              width={64}
                              height={64}
                              className="opacity-30"
                              priority={index === 0} // Prioridade alta para primeira imagem
                              fetchPriority="high" // Fetchpriority alta para primeira imagem
                              loading="eager" // Carregamento imediato
                            />
                          </div> */}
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
                  : recipes.map((recipe, index) => (
                      <li
                        key={recipe.id}
                        className="w-full md:w-1/3 flex-shrink-0 px-2 md:px-4"
                        ref={index === 0 ? firstSlideRef : null} // Referência ao primeiro slide
                      >
                        <article className="h-full">
                          <Link
                            href={`/receita/${recipe.slug}`}
                            className="block h-full"
                            aria-label={`Ver receita de ${recipe.title}`}
                            prefetch={index < 3} // Pré-carregar links das primeiras receitas
                          >
                            <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all cursor-pointer h-full flex flex-col md:hover:scale-105 md:hover:bg-[#ff4800] md:[&:hover_*]:text-white">
                              <figure className="relative h-48 md:h-56">
                                <Image
                                  src={
                                    recipe.imageUrl ||
                                    "/images/default-recipe.jpg"
                                  }
                                  alt={`Foto da receita: ${recipe.title}`}
                                  fill
                                  className="object-cover"
                                  sizes={
                                    isMobile
                                      ? "95vw"
                                      : "(max-width: 768px) 95vw, (max-width: 1200px) 50vw, 33vw"
                                  }
                                  priority={index === 0} // Prioridade alta APENAS para primeira imagem
                                  fetchPriority={index === 0 ? "high" : "auto"} // Fetchpriority alta para LCP
                                  loading={index < 2 ? "eager" : "lazy"} // Carregamento imediato apenas para primeiras imagens
                                  quality={index < 3 ? 50 : 50}
                                  placeholder="blur"
                                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCBmaWxsPSIjZmY0ODAwMjAiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiLz48L3N2Zz4="
                                />
                              </figure>
                              <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-lg font-semibold text-primary transition-colors mb-auto">
                                  {recipe.title}
                                </h3>
                                <dl className="flex justify-between mt-2 text-sm text-gray-600">
                                  <div>
                                    <dt className="sr-only">
                                      Tempo de preparo
                                    </dt>
                                    <dd>
                                      {recipe.preparationTime +
                                        recipe.cookingTime}{" "}
                                      min
                                    </dd>
                                  </div>
                                  <div>
                                    <dt className="sr-only">
                                      Nível de dificuldade
                                    </dt>
                                    <dd>
                                      {translateDifficulty(recipe.difficulty)}
                                    </dd>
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

            <button
              onClick={nextSlide}
              aria-label="Próxima receita"
              className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 md:bg-white shadow-lg hover:bg-primary/10 p-2 md:p-3 rounded-full transition-all duration-200 border border-primary"
            >
              <svg
                className="w-6 h-6 md:w-8 md:h-8 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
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
                  currentIndex === index
                    ? "bg-[#ff4800] w-4"
                    : "bg-gray-600 w-2"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
