"use client";

import { useState, useEffect, useRef, useCallback } from "react";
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

// Dados mockados para carregamento instantâneo
const mockRecipes: Recipe[] = [
  {
    id: 1,
    title: "Carregando receitas...",
    slug: "#",
    imageUrl: "/images/default-recipe.jpg",
    preparationTime: 0,
    cookingTime: 0,
    difficulty: "easy",
  },
  {
    id: 2,
    title: "Carregando receitas...",
    slug: "#",
    imageUrl: "/images/default-recipe.jpg",
    preparationTime: 0,
    cookingTime: 0,
    difficulty: "easy",
  },
  {
    id: 3,
    title: "Carregando receitas...",
    slug: "#",
    imageUrl: "/images/default-recipe.jpg",
    preparationTime: 0,
    cookingTime: 0,
    difficulty: "easy",
  },
];

export default function RecipeCarousel() {
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes); // Inicializar com dados mockados
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const firstSlideRef = useRef<HTMLLIElement>(null);

  // Detector de tamanho de tela
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Buscar receitas com implementação de cache
  useEffect(() => {
    // Verificar se temos dados em cache
    const cachedRecipes = sessionStorage.getItem("carousel-recipes");
    const cachedTimestamp = sessionStorage.getItem("carousel-timestamp");

    // Se temos dados em cache e são recentes (menos de 5 minutos)
    if (
      cachedRecipes &&
      cachedTimestamp &&
      Date.now() - parseInt(cachedTimestamp) < 5 * 60 * 1000
    ) {
      setRecipes(JSON.parse(cachedRecipes));
      setLoading(false);
      return;
    }

    const fetchRecipes = async () => {
      try {
        // Usar AbortController para limitar o tempo da solicitação
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const response = await fetch("/api/recipes", {
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) throw new Error("Failed to fetch recipes");
        const data = await response.json();

        // Processar os dados fora da atualização de estado
        const shuffledRecipes = [...data]
          .sort(() => Math.random() - 0.5)
          .slice(0, 6);

        // Cache dos resultados
        sessionStorage.setItem("carousel-recipes", JSON.stringify(shuffledRecipes));
        sessionStorage.setItem("carousel-timestamp", Date.now().toString());

        setRecipes(shuffledRecipes);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching recipes:", error);
        setLoading(false);
      }
    };

    fetchRecipes();

    // Pré-renderizar a imagem padrão
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = "/images/default-recipe.jpg";
    document.head.appendChild(link);
  }, []);

  // Lógica do carrossel e funcionalidades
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

  // Utilitários
  const translateDifficulty = (difficulty: string) => {
    const translations: { [key: string]: string } = {
      easy: "Fácil",
      medium: "Médio",
      hard: "Difícil",
    };
    return translations[difficulty.toLowerCase()] || difficulty;
  };

  // Manipuladores de toque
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

  // Atualize o getOptimizedImageUrl para usar formatos modernos e dimensões apropriadas
  const getOptimizedImageUrl = useCallback((url: string, width: number = 416) => {
    if (!url || url === "/images/default-recipe.jpg") return "/images/default-recipe.jpg";

    try {
      // Obter a URL base do Supabase
      let imageUrl;
      
      // Verificar se a URL já contém o caminho do Supabase
      if (url.includes('https://faiefzhkyqeeqjdomeje.supabase.co')) {
        imageUrl = url;
      } else {
        // Caso contrário, construir a URL completa do Supabase
        imageUrl = `https://faiefzhkyqeeqjdomeje.supabase.co/storage/v1/object/public/recipe-images/${url}`;
      }
      
      // Calcular altura proporcional (aspect ratio ~1.6)
      const height = Math.round(width * 0.63);
      
      // Usar Cloudinary com formatos modernos, dimensões específicas e alta compressão
      return `https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto:eco,w_${width},h_${height},c_fill,dpr_auto/${encodeURIComponent(imageUrl)}`;
    } catch (e) {
      console.error("Error processing image URL:", e);
      return "/images/default-recipe.jpg";
    }
  }, []); // Array de dependências vazio porque a função não depende de nenhum estado ou prop

  // Quando o índice muda, pré-carregar a próxima imagem
  useEffect(() => {
    if (!loading) {
      const nextIndex = (currentIndex + 1) % recipes.length;
      
      // Função movida para dentro do useEffect para evitar dependência externa
      const preloadNextImage = (index: number) => {
        if (index >= recipes.length) return;
        const url = getOptimizedImageUrl(recipes[index].imageUrl);
        const img = typeof window !== "undefined" ? new window.Image() : null;
        if (img) img.src = url;
      };
      
      preloadNextImage(nextIndex);
    }
  }, [currentIndex, loading, recipes, getOptimizedImageUrl]);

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
                {recipes.map((recipe, index) => (
                  <li
                    key={recipe.id}
                    className={`w-full md:w-1/3 flex-shrink-0 px-2 md:px-4 ${
                      loading ? "animate-pulse" : ""
                    }`}
                    ref={index === 0 ? firstSlideRef : null}
                  >
                    <article className="h-full">
                      <Link
                        href={loading ? "#" : `/receita/${recipe.slug}`}
                        className="block h-full"
                        aria-label={`Ver receita de ${recipe.title}`}
                        onClick={(e) => {
                          if (loading) {
                            e.preventDefault();
                          }
                        }}
                        prefetch={!loading && index < 3}
                      >
                        <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all cursor-pointer h-full flex flex-col md:hover:scale-105 md:hover:bg-[#ff4800] md:[&:hover_*]:text-white">
                          <figure className="relative h-48 md:h-56">
                            <Image
                              src={
                                loading
                                  ? "/images/default-recipe.jpg"
                                  : getOptimizedImageUrl(
                                      recipe.imageUrl,
                                      isMobile ? 352 : 416
                                    )
                              }
                              alt={`Foto da receita: ${recipe.title}`}
                              fill
                              unoptimized
                              className={`object-cover ${
                                loading ? "opacity-30" : ""
                              }`}
                              sizes={
                                isMobile
                                  ? "352px"
                                  : "(max-width: 768px) 352px, (max-width: 1200px) 384px, 416px"
                              }
                              priority={index === 0}
                              fetchPriority={index === 0 ? "high" : "auto"}
                              loading={index < 2 ? "eager" : "lazy"}
                              placeholder="blur"
                              blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCBmaWxsPSIjZmY0ODAwMjAiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiLz48L3N2Zz4="
                              quality={65} // Adiciona controle de qualidade explícito
                              onError={() => {
                                console.log(`Image failed to load: ${recipe.title}. Trying direct URL...`);
                                
                                // Encontra a imagem atual
                                const imgElement = document.querySelector(`img[alt="Foto da receita: ${recipe.title}"]`);
                                if (imgElement) {
                                  // Verificar se já tentamos recuperar esta imagem para evitar loops
                                  if ((imgElement as HTMLImageElement).dataset.retryAttempted === "true") {
                                    console.log("Já tentamos recuperar esta imagem. Usando imagem padrão definitiva.");
                                    return;
                                  }
                                  
                                  // Marcar que já tentamos recuperar esta imagem
                                  (imgElement as HTMLImageElement).dataset.retryAttempted = "true";
                                  
                                  // Se a URL for do Cloudinary, tenta a URL direta do Supabase
                                  const currentSrc = (imgElement as HTMLImageElement).src;
                                  if (currentSrc.includes('cloudinary')) {
                                    try {
                                      // Gerar URL direta do Supabase - abordagem simplificada e mais robusta
                                      let directUrl;
                                      if (recipe.imageUrl.includes('https://')) {
                                        // Se já é uma URL completa
                                        directUrl = recipe.imageUrl;
                                      } else {
                                        // Se é apenas o nome do arquivo
                                        directUrl = `https://faiefzhkyqeeqjdomeje.supabase.co/storage/v1/object/public/recipe-images/${recipe.imageUrl}`;
                                      }
                                      
                                      console.log(`Tentando URL direta: ${directUrl}`);
                                      (imgElement as HTMLImageElement).src = directUrl;
                                    } catch (e) {
                                      console.error(`Erro ao gerar URL direta: ${e}`);
                                      (imgElement as HTMLImageElement).src = "/images/default-recipe.jpg";
                                    }
                                  } else {
                                    // Já está usando URL direta ou já tentou, usar fallback final
                                    (imgElement as HTMLImageElement).src = "/images/default-recipe.jpg";
                                  }
                                }
                              }}
                            />
                          </figure>
                          <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-lg font-semibold text-primary transition-colors mb-auto">
                              {recipe.title}
                            </h3>
                            {(!loading || recipe.preparationTime > 0) && (
                              <dl className="flex justify-between mt-2 text-sm text-gray-600">
                                <div>
                                  <dt className="sr-only">Tempo de preparo</dt>
                                  <dd>
                                    {recipe.preparationTime + recipe.cookingTime}{" "}
                                    min
                                  </dd>
                                </div>
                                <div>
                                  <dt className="sr-only">
                                    Nível de dificuldade
                                  </dt>
                                  <dd>{translateDifficulty(recipe.difficulty)}</dd>
                                </div>
                              </dl>
                            )}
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
