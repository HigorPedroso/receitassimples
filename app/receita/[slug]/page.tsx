import Link from "next/link";
import { Suspense } from "react";
import Loading from "./loading";
import { Recipe } from "@/types/recipe";
import { notFound } from "next/navigation";
import RecipeRating from "@/components/RecipeRating";
import type { Metadata } from "next";
import ShareButton from "@/components/ShareButton";
import GoogleAd from "@/components/GoogleAd";
import CookingMode from "@/components/CookingMode";
import IngredientsWithCalculator from "@/components/IngredientsWithCalculator";
import StepWithTimer from "@/components/StepWithTimer";
import WhatsAppShare from "@/components/WhatsAppShare";

async function getRecipe(slug: string) {
  try {
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? "https://www.receitassimplesonline.com.br"
        : "http://localhost:3000";

    const encodedSlug = encodeURIComponent(slug);
    const response = await fetch(`${baseUrl}/api/recipe/${encodedSlug}`, {
      cache: 'no-store', // Remove cache for development
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) return null;
    return response.json();
  } catch (error) {
    console.error("Error fetching recipe:", error);
    return null;
  }
}

async function recordView(slug: string) {
  try {
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? "https://www.receitassimplesonline.com.br"
        : "http://localhost:3000";

    await fetch(`${baseUrl}/api/recipe/${slug}/view`, {
      method: "POST",
      cache: "no-store",
    });
  } catch (error) {
    console.error("Error recording view:", error);
  }
}

async function getRecipeRating(slug: string) {
  try {
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? "https://www.receitassimplesonline.com.br"
        : "http://localhost:3000";

    const response = await fetch(`${baseUrl}/api/recipe/${slug}/rating`, {
      cache: "no-store",
    });

    if (!response.ok) return null;
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching recipe rating:", error);
    return null;
  }
}

// Função para extrair texto limpo do HTML
function extractTextFromHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ') // Remove todas as tags HTML
    .replace(/\s+/g, ' ') // Substitui múltiplos espaços por um único espaço
    .trim(); // Remove espaços no início e fim
}

// Modifique a função generateMetadata para garantir que está funcionando corretamente
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipe(slug);

  if (!recipe) {
    return {
      title: "Receita não encontrada - Receitas Simples",
      description: "A receita que você procura não foi encontrada.",
    };
  }

  const fullTitle = `${recipe.title} - Receita Facil | Receitas Simples`;
  
  // Use a descrição rica da receita como base para a metadescrição
  let description = '';
  if (recipe.description) {
    // Extrai texto limpo da descrição HTML e limita a 155-160 caracteres
    const cleanDescription = extractTextFromHtml(recipe.description);
    description = cleanDescription.length > 155 
      ? cleanDescription.substring(0, 152) + '...' 
      : cleanDescription;
  } else {
    // Fallback para a descrição padrão se não houver descrição rica
    description = `Aprenda a fazer ${
      recipe.title.split(":")[0]
    } de forma simples e pratica! ` +
    `Receita ${
      recipe.difficulty === "easy"
        ? "facil"
        : recipe.difficulty === "medium"
        ? "media"
        : "elaborada"
    } ` +
    `pronta em ${recipe.preparationTime + recipe.cookingTime} minutos.`;
  }

  return {
    title: fullTitle,
    description, // Metadescrição
    keywords: [
      recipe.title.toLowerCase(),
      "receita",
      "culinária brasileira",
      recipe.category?.name,
      "receitas simples",
      "como fazer",
      "passo a passo",
      recipe.ingredients.slice(0, 3).join(", ").toLowerCase(),
    ].filter(Boolean),
    openGraph: {
      title: fullTitle,
      description,
      type: "article",
      publishedTime: recipe.createdAt,
      modifiedTime: recipe.updatedAt,
      authors: [recipe.author?.name],
      images: [
        {
          url: recipe.imageUrl,
          width: 1200,
          height: 630,
          alt: `${recipe.title} - Foto da receita pronta`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [recipe.imageUrl],
    },
  };
}

function getImageBaseName(imageUrl: string) {
  // Remove a URL base, se houver, e a extensão
  const fileName = imageUrl.split("/").pop() || imageUrl;
  return fileName.replace(/\.(jpg|jpeg|png|webp|avif)$/i, "");
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = await getRecipe(slug);
  const ratingData = await getRecipeRating(slug);

  const description =
    `Aprenda a fazer ${
      recipe.title.split(":")[0]
    } de forma simples e prática! ` +
    `Receita ${
      recipe.difficulty === "easy"
        ? "fácil"
        : recipe.difficulty === "medium"
        ? "média"
        : "elaborada"
    } ` +
    `pronta em ${recipe.preparationTime} minutos.`;

  if (!recipe) {
    notFound();
  }

  await recordView(slug);

  const cloudName = "dxhpovyg1";
  const supabaseBase =
    "https://faiefzhkyqeeqjdomeje.supabase.co/storage/v1/object/public/recipe-images";
  const imageBase = getImageBaseName(recipe.imageUrl); // sem extensão

  const widths = [320, 640, 960, 1280];

  function makeSrcSet(format: string) {
    return widths
      .map((w) => `https://res.cloudinary.com/${cloudName}/image/fetch/f_${format},q_auto,w_${w}/${supabaseBase}/${imageBase}.jpg ${w}w`)
      .join(", ");
  }

  return (
    <Suspense fallback={<Loading />}>
      <article
        className="max-w-4xl mx-auto py-4 md:py-8 px-2 md:px-4"
        itemType="https://schema.org/Recipe"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Recipe",
              "@id": `https://www.receitassimplesonline.com.br/receita/${recipe.slug}`,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://www.receitassimplesonline.com.br/receita/${recipe.slug}`,
              },
              name: recipe.title,
              image: [recipe.imageUrl],
              description: description,
              datePublished: recipe.createdAt,
              dateModified: recipe.updatedAt,
              keywords: [
                "receita",
                "culinária brasileira",
                recipe.category?.name,
                "receitas simples",
                recipe.title.toLowerCase(),
              ].filter(Boolean),
              author: {
                "@type": "Person",
                name: recipe.author?.name,
              },
              prepTime: `PT${recipe.preparationTime}M`,
              totalTime: `PT${recipe.preparationTime + recipe.cookingTime}M`,
              recipeCuisine: "Brasileira",
              recipeYield: `${recipe.servings} porções`,
              recipeIngredient: recipe.ingredients,
              recipeInstructions: recipe.steps.map(
                (step: string, index: number) => ({
                  "@type": "HowToStep",
                  name: `Passo ${index + 1}`,
                  position: index + 1,
                  text: step,
                  image: recipe.imageUrl,
                  url: `${
                    process.env.NODE_ENV === "production"
                      ? "https://www.receitassimplesonline.com.br"
                      : "http://localhost:3000"
                  }/receita/${recipe.slug}#step-${index + 1}`,
                })
              ),
              recipeCategory: recipe.category?.name,
              aggregateRating:
                ratingData &&
                ratingData.total > 0 &&
                ratingData.average >= 1 &&
                ratingData.average <= 5
                  ? {
                      "@type": "AggregateRating",
                      ratingValue: Math.min(
                        Math.max(ratingData.average, 1),
                        5
                      ).toFixed(1),
                      ratingCount: ratingData.total,
                      bestRating: "5",
                      worstRating: "1",
                    }
                  : undefined,
              nutrition: {
                "@type": "NutritionInformation",
                calories: `${recipe.calories || 0} calories`,
                proteinContent: `${recipe.proteins || 0} g`,
                carbohydrateContent: `${recipe.carbohydrates || 0} g`,
                // Como não há campo "fat" no schema, podemos omiti-lo ou usar um valor padrão
                fatContent: "0 g",
                servingSize: `${recipe.servings} porção`,
              },
              isPartOf: recipe.webStorySlug
                ? {
                    "@type": "CreativeWork",
                    "@id": `https://www.receitassimplesonline.com.br/web-stories/${recipe.webStorySlug}`,
                    url: `https://www.receitassimplesonline.com.br/web-stories/${recipe.webStorySlug}`,
                    name: `Web Story: ${recipe.title}`,
                  }
                : undefined,
            }),
          }}
        />
        <figure className="relative h-48 md:h-96 mb-4 md:mb-8 rounded-lg overflow-hidden">
          <picture>
            <source
              type="image/avif"
              srcSet={makeSrcSet("avif")}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <source
              type="image/webp"
              srcSet={makeSrcSet("webp")}
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <img
              src={`https://res.cloudinary.com/${cloudName}/image/fetch/f_auto,q_auto,w_640/${supabaseBase}/${imageBase}.jpg`}
              srcSet={makeSrcSet("auto")}
              sizes="(max-width: 768px) 100vw, 800px"
              alt={`${recipe.title} - Foto da receita pronta`}
              className="object-cover w-full h-full absolute inset-0"
              loading="lazy"
              decoding="async"
              width={800}
              height={384}
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </picture>
        </figure>

        <header className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6 md:mb-8">
          <div className="max-w-2xl">
            <h1 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4 leading-tight tracking-tight">
              {recipe.title}
            </h1>
            <div 
              className="max-w-none text-gray-700 leading-relaxed space-y-4
                [&>h2]:text-xl [&>h2]:text-orange-600 [&>h2]:font-semibold [&>h2]:border-l-4 [&>h2]:border-orange-500 [&>h2]:pl-3 [&>h2]:mb-3 [&>h2]:mt-4
                [&>h3]:text-lg [&>h3]:text-gray-800 [&>h3]:font-semibold [&>h3]:mb-3 [&>h3]:mt-4 [&>h3]:border-b [&>h3]:border-gray-200 [&>h3]:pb-1
                [&>h4]:text-base [&>h4]:text-orange-700 [&>h4]:font-semibold [&>h4]:mb-2 [&>h4]:mt-3 [&>h4]:bg-orange-50 [&>h4]:px-3 [&>h4]:py-2 [&>h4]:rounded-md
                [&>h5]:text-sm [&>h5]:text-gray-600 [&>h5]:font-medium [&>h5]:mb-2 [&>h5]:mt-2
                [&>p]:mb-3 [&>p]:text-base [&>p]:leading-relaxed
                [&>ul]:my-4 [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:list-disc [&>ul]:list-outside
                [&>ol]:my-4 [&>ol]:pl-6 [&>ol]:space-y-2 [&>ol]:list-decimal [&>ol]:list-outside
                [&>li]:text-gray-700 [&>li]:leading-relaxed [&>li]:ml-0
                [&>strong]:text-gray-900 [&>strong]:font-semibold
                [&>em]:text-gray-600 [&>em]:italic
                [&>a]:text-orange-600 [&>a]:underline hover:[&>a]:text-orange-700
                [&>blockquote]:border-l-4 [&>blockquote]:border-orange-300 [&>blockquote]:bg-orange-50 [&>blockquote]:p-4 [&>blockquote]:italic [&>blockquote]:my-4
                [&>p:first-child]:text-lg [&>p:first-child]:font-medium [&>p:first-child]:text-gray-800"
              dangerouslySetInnerHTML={{ __html: recipe.description || "" }}
            />
          </div>
          <aside className="flex flex-col md:block gap-3 md:gap-0">
            <div className="flex justify-between md:items-start items-center">
              <div className="flex items-center w-full gap-2 md:gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                  {recipe.author?.avatar && (
                    <img
                      src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_96,h_96,c_fill,g_face/${encodeURIComponent(
                        recipe.author.avatar
                      )}`}
                      alt={recipe.author.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <div className="w-30">
                  <p className="text-sm md:text-base font-semibold">
                    {recipe.author?.name}
                  </p>
                  <p className="text-sm md:text-sm text-gray-600">
                    {recipe.author?.role === "author"
                      ? "Autor"
                      : recipe.author?.role || "Chef"}
                  </p>
                </div>
              </div>
            </div>
            {/* Mobile */}
            <div className="flex items-center text-center justify-between">
              <p className="text-sm text-gray-500 md:text-right">
                {new Date(recipe.createdAt).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              <ShareButton
                title={recipe.title}
                description={recipe.description}
                className="block md:hidden mt-[-5]"
              />
            </div>
            <ShareButton
              title={recipe.title}
              description={recipe.description}
              className="hidden md:block"
            />
          </aside>
        </header>

        <div className="my-6">
          {/* Versão desktop - tamanho específico para desktop */}
          <div className="hidden md:block">
            <GoogleAd
              slot="4365851849"
              width={728}
              height={90}
              display="block"
              style={{ margin: "0 auto" }}
            />
          </div>
        </div>

        <GoogleAd slot="4365851849" style={{ margin: "10px 0" }} />

        <section
          className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-2 "
          aria-label="Informações da receita"
        >
          <div className="bg-white p-3 md:p-4 rounded-lg shadow text-center">
            <p className="text-sm md:text-base text-gray-600">Preparo</p>
            <p className="text-lg md:text-xl font-semibold">
              {recipe.preparationTime}min
            </p>
          </div>
          <div className="bg-white p-3 md:p-4 rounded-lg shadow text-center">
            <p className="text-sm md:text-base text-gray-600">Porções</p>
            <p className="text-lg md:text-xl font-semibold">
              {recipe.servings}
            </p>
          </div>
          <div className="bg-white p-3 md:p-4 rounded-lg shadow text-center">
            <p className="text-sm md:text-base text-gray-600">Dificuldade</p>
            <p className="text-lg md:text-xl font-semibold">
              {recipe.difficulty === "easy"
                ? "Fácil"
                : recipe.difficulty === "medium"
                ? "Médio"
                : recipe.difficulty === "hard"
                ? "Difícil"
                : "Não especificado"}
            </p>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <IngredientsWithCalculator 
            originalServings={recipe.servings}
            originalIngredients={recipe.ingredients}
          />

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <svg
                className="w-6 h-6 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
                />
              </svg>
              Modo de Preparo
              <span className="text-sm font-normal ml-auto text-gray-500">
                {recipe.preparationTime + recipe.cookingTime} min
              </span>
            </h2>
            <ol className="space-y-6">
              {recipe.steps.map((step: string, index: number) => (
                <li key={index} className="flex group">
                  <div className="flex flex-col items-center mr-4">
                    <div className="w-8 h-8 bg-blue-100 text-gray-500 rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    {index < recipe.steps.length - 1 && (
                      <div className="w-0.5 h-full bg-blue-100 my-2" />
                    )}
                  </div>
                  <StepWithTimer step={step} stepIndex={index} />
                </li>
              ))}
            </ol>
            
            {/* Botão do Modo Cozinhar */}
            <div className="mt-8">
              <CookingMode recipe={recipe} />
            </div>
            
            {/* Compartilhamento WhatsApp */}
            <div className="mt-4">
              <WhatsAppShare recipe={recipe} />
            </div>
          </div>
        </div>

        {/* Related Recipe */}
        {recipe.category.recipes && recipe.category.recipes.length > 0 && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Confira também</h3>
            {(() => {
              // Filtra para remover a receita atual e garantir que recomendamos algo diferente
              const otherRecipes = recipe.category.recipes.filter(
                (relatedRecipe: Recipe) =>
                  relatedRecipe.slug !== recipe.slug
              );

              if (otherRecipes.length === 0) return null;

              // Seleciona uma receita aleatória da lista filtrada
              const randomIndex = Math.floor(
                Math.random() * otherRecipes.length
              );
              const randomRecipe = otherRecipes[randomIndex];

              return (
                <Link
                  href={`/receita/${randomRecipe.slug}`}
                  className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-lg transition-colors"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_128,h_128,c_fill,g_auto/${encodeURIComponent(
                        randomRecipe.imageUrl
                      )}`}
                      alt={randomRecipe.title}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {randomRecipe.title}
                    </p>
                    <p className="text-sm text-gray-600">
                      Ver receita completa
                    </p>
                  </div>
                </Link>
              );
            })()}
          </div>
        )}

        <div className="flex justify-center my-6">
          <GoogleAd
            slot="9003170668"
            style={{
              display: "inline-block",
              width: "300px",
              height: "250px",
            }}
          />
        </div>

        {recipe.keywords?.slice(0, 1).map((keyword: string) => (
          <Link
            href={`/busca?q=${encodeURIComponent(keyword)}`}
            key={keyword}
            className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-lg transition-colors"
          >
            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_128,h_128,c_fill,g_auto/${encodeURIComponent(
                  recipe.imageUrl
                )}`}
                alt={keyword}
                width={64}
                height={64}
                className="object-cover w-full h-full"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p className="font-medium text-gray-900">{keyword}</p>
              <p className="text-sm text-gray-600">
                Ver mais receitas similares
              </p>
            </div>
          </Link>
        ))}

        <div className="my-6">
          {/* Versão desktop - tamanho específico para desktop */}
          <div className="hidden md:block">
            <GoogleAd
              slot="4365851849"
              width={728}
              height={90}
              display="block"
              style={{ margin: "0 auto" }}
            />
          </div>
        </div>

        <GoogleAd slot="4912646754" style={{ margin: "10px 0" }} />

        {recipe.tips && (
          <div className="mt-8 md:mt-2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                Dicas extras
              </h2>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6">
                <div className="p-4 bg-gray-50 rounded-lg text-gray-700 whitespace-pre-line flex-1 md:max-w-[80%] order-2 md:order-1">
                  {recipe.tips
                    ?.split("<br>")
                    .join("\n")
                    .split("\n")
                    .map((tip: string, index: number) => {
                      if (tip.includes("<b>") && tip.includes("</b>")) {
                        const parts = tip.split(/<b>|<\/b>/);
                        return (
                          <p key={index} className="mb-2">
                            {parts.map((part: string, i: number) =>
                              i % 2 === 1 ? (
                                <strong key={i}>{part}</strong>
                              ) : (
                                part
                              )
                            )}
                          </p>
                        );
                      }
                      return (
                        <p key={index} className="mb-2">
                          {tip}
                        </p>
                      );
                    })}
                </div>
                <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 mx-auto md:mx-0 order-1 md:order-2">
                  <img
                    src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_256,h_256,c_pad,b_white/${encodeURIComponent(
                      "https://www.receitassimplesonline.com.br/images/tips.png"
                    )}`}
                    alt="Dicas de preparo"
                    className="object-contain w-full h-full"
                    width={128}
                    height={128}
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: "1/1" }}
                  />
                </div>
              </div>
              {/* FAQ após dicas extras */}
              {recipe.recipeExtra?.faq && (
                <div className="mt-8">
                  <h2 className="text-xl font-bold mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 14h.01M16 10h.01M12 10h.01M12 18h.01" />
                    </svg>
                    Perguntas Frequentes
                  </h2>
                  <div 
                    className="bg-gray-50 rounded-lg p-4 max-w-none text-gray-700 leading-relaxed space-y-4
                      [&>h2]:text-xl [&>h2]:text-orange-600 [&>h2]:font-semibold [&>h2]:border-l-4 [&>h2]:border-orange-500 [&>h2]:pl-3 [&>h2]:mb-3 [&>h2]:mt-4
                      [&>h3]:text-lg [&>h3]:text-gray-800 [&>h3]:font-semibold [&>h3]:mb-3 [&>h3]:mt-4 [&>h3]:border-b [&>h3]:border-gray-200 [&>h3]:pb-1
                      [&>h4]:text-base [&>h4]:text-orange-700 [&>h4]:font-semibold [&>h4]:mb-2 [&>h4]:mt-3 [&>h4]:bg-orange-50 [&>h4]:px-3 [&>h4]:py-2 [&>h4]:rounded-md
                      [&>h5]:text-sm [&>h5]:text-gray-600 [&>h5]:font-medium [&>h5]:mb-2 [&>h5]:mt-2
                      [&>p]:mb-3 [&>p]:text-base [&>p]:leading-relaxed
                      [&>ul]:my-4 [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:list-disc [&>ul]:list-outside
                      [&>ol]:my-4 [&>ol]:pl-6 [&>ol]:space-y-2 [&>ol]:list-decimal [&>ol]:list-outside
                      [&>li]:text-gray-700 [&>li]:leading-relaxed [&>li]:ml-0
                      [&>strong]:text-gray-900 [&>strong]:font-semibold
                      [&>em]:text-gray-600 [&>em]:italic
                      [&>a]:text-orange-600 [&>a]:underline hover:[&>a]:text-orange-700
                      [&>blockquote]:border-l-4 [&>blockquote]:border-orange-300 [&>blockquote]:bg-orange-50 [&>blockquote]:p-4 [&>blockquote]:italic [&>blockquote]:my-4" 
                    dangerouslySetInnerHTML={{ __html: recipe.recipeExtra.faq }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        <RecipeRating slug={recipe.slug} />

        <div className="my-6">
          {/* Versão desktop - tamanho específico para desktop */}
          <div className="hidden md:block">
            <GoogleAd
              slot="4365851849"
              width={728}
              height={90}
              display="block"
              style={{ margin: "0 auto" }}
            />
          </div>
        </div>

        <GoogleAd slot="2679071946" style={{ margin: "10px 0" }} />

        <div className="mt-4 md:mt-2">
          <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
            Receitas Relacionadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {(() => {
              const otherRecipes =
                recipe.category.recipes?.filter(
                  (relatedRecipe: Recipe) => relatedRecipe.slug !== recipe.slug
                ) || [];

              const shuffledRecipes = [...otherRecipes];
              for (let i = shuffledRecipes.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffledRecipes[i], shuffledRecipes[j]] = [
                  shuffledRecipes[j],
                  shuffledRecipes[i],
                ];
              }

              return shuffledRecipes
                .slice(0, 6)
                .map((relatedRecipe: Recipe) => (
                  <Link
                    href={`/receita/${relatedRecipe.slug}`}
                    key={relatedRecipe.id}
                    className="group bg-white rounded-lg shadow-md overflow-hidden"
                  >
                    <div className="relative h-40 md:h-48">
                      <img
                        src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_600,h_192,c_fill,g_auto/${encodeURIComponent(
                          String(relatedRecipe.imageUrl)
                        )}`}
                        alt={
                          relatedRecipe.title || "Imagem da receita relacionada"
                        }
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        width={600}
                        height={192}
                        loading="lazy"
                        decoding="async"
                        style={{ position: "absolute", inset: 0 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-white font-semibold line-clamp-2 text-lg mb-1 text-shadow">
                          {relatedRecipe.title}
                        </h3>
                        <div className="flex items-center gap-3 text-white/90 text-sm">
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            {relatedRecipe.preparationTime +
                              relatedRecipe.cookingTime}
                            min
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            {relatedRecipe.difficulty === "easy"
                              ? "Fácil"
                              : relatedRecipe.difficulty === "medium"
                              ? "Médio"
                              : relatedRecipe.difficulty === "hard"
                              ? "Difícil"
                              : "Não especificado"}
                          </span>
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded text-sm">
                        {relatedRecipe.category?.name === "not"
                          ? "não sabe cozinhar"
                          : relatedRecipe.category?.name}
                      </div>
                    </div>
                  </Link>
                ));
            })()}
          </div>
        </div>
        
        {/* Botão WhatsApp Fixo */}
        <WhatsAppShare recipe={recipe} isFixed={true} />
      </article>
    </Suspense>
  );
}
