"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Pagination from "@/components/Pagination";
import { Category } from "@/types/recipe";
import GoogleAd from "@/components/GoogleAd";

export default function CategoryContent({
  params,
}: {
  params: { slug: string };
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [sortBy, setSortBy] = useState("newest");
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

  const createSlug = (text: string) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/categories/${params.slug}`);
        const data = await response.json();
        if (data.length > 0) {
          const categoryData = data[0].category;
          setCategory({
            ...categoryData,
            name:
              categoryData.name === "not"
                ? "Não sabe cozinhar"
                : categoryData.name,
          });
          const recipesWithFormatting = data.map((recipe: Recipe) => ({
            ...recipe,
            slug: createSlug(recipe.title),
          }));
          const sortedData = [...recipesWithFormatting].sort(
            (a, b) => b.id - a.id
          );
          setRecipes(sortedData);
        }
        setIsLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setIsLoading(false);
      }
    }

    fetchData();
  }, [params.slug]);

  const sortRecipes = (recipes: Recipe[]) => {
    switch (sortBy) {
      case "newest":
        return [...recipes].sort((a, b) => Number(b.id) - Number(a.id));
      case "oldest":
        return [...recipes].sort((a, b) => Number(a.id) - Number(b.id));
      case "a-z":
        return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
      case "z-a":
        return [...recipes].sort((a, b) => b.title.localeCompare(a.title));
      default:
        return recipes;
    }
  };

  const sortedRecipes = sortRecipes(recipes);
  const totalPages = Math.ceil(sortedRecipes.length / recipesPerPage);
  const startIndex = (currentPage - 1) * recipesPerPage;
  const currentRecipes = sortedRecipes.slice(
    startIndex,
    startIndex + recipesPerPage
  );

  return (
    <div className="max-w-7xl mx-auto py-4 md:py-8 px-2 md:px-4">
      {/* Anúncio apenas para desktop no topo da página */}
      <div className="hidden md:flex justify-center my-6">
        <GoogleAd
          slot="9073337321"
          style={{ display: "inline-block", width: "728px", height: "90px" }}
        />
      </div>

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
                <Link href="/" className="hover:text-[#ff4800]">
                  Home
                </Link>
                <span>/</span>
                <Link href="/categories" className="hover:text-[#ff4800]">
                  Categorias
                </Link>
                <span>/</span>
                <span className="text-[#ff4800]">{category.name}</span>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">
                {category.name}
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Receitas da categoria
              </p>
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
                onClick={() => setSortBy("newest")}
                className={`px-3 md:px-4 py-2 rounded-lg border-2 border-[#ff4800] text-sm md:text-base ${
                  sortBy === "newest"
                    ? "bg-[#ff4800] text-white"
                    : "bg-white text-[#ff4800]"
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                Mais recentes ↓
              </button>
              <button
                onClick={() => setSortBy("oldest")}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === "oldest"
                    ? "bg-[#ff4800] text-white"
                    : "bg-white text-[#ff4800]"
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                Mais antigos ↑
              </button>
              <button
                onClick={() => setSortBy("a-z")}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === "a-z"
                    ? "bg-[#ff4800] text-white"
                    : "bg-white text-[#ff4800]"
                } hover:bg-[#ff4800] hover:text-white transition-colors`}
              >
                A-Z
              </button>
              <button
                onClick={() => setSortBy("z-a")}
                className={`px-4 py-2 rounded-lg border-2 border-[#ff4800] ${
                  sortBy === "z-a"
                    ? "bg-[#ff4800] text-white"
                    : "bg-white text-[#ff4800]"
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
            <div
              key={i}
              className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse min-h-[320px] md:h-[380px] flex flex-col"
            >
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
          currentRecipes.map((recipe: Recipe, index: number) => (
            <React.Fragment key={recipe.id}>
              {/* Card da receita - mantido igual ao original */}
              <Link href={`/receita/${recipe.slug}`}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 hover:bg-[#ff4800] transition-all duration-300 group cursor-pointer min-h-[320px] md:h-[420px] flex flex-col">
                  <div className="relative h-32 md:h-48 flex-shrink-0">
                    <Image
                      src={recipe.imageUrl}
                      alt={recipe.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3 md:p-4 flex flex-col flex-grow">
                    <h3 className="text-base md:text-lg font-semibold text-primary group-hover:text-white transition-colors md:line-clamp-2">
                      {recipe.title}
                    </h3>
                    <p className="hidden md:block text-sm text-gray-600 group-hover:text-white/90 mb-2 line-clamp-2 flex-grow">
                      {recipe.description
                        ? recipe.description.length > 120
                          ? `${recipe.description.substring(0, 120).trim()}...`
                          : recipe.description
                        : "Descubra esta deliciosa receita!"}
                    </p>
                    <div className="flex justify-between text-xs md:text-sm text-gray-500 group-hover:text-white/90 mt-auto">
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
                  <div className="hidden md:flex justify-center">
                    <GoogleAd
                      slot="9003170668"
                      width={728}
                      height={90}
                      display="block"
                    />
                  </div>

                  <div>
                    <GoogleAd slot="9003170668" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))
        ) : (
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
              Não encontramos nenhuma receita nesta categoria no momento. Tente
              novamente mais tarde ou explore outras categorias.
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
