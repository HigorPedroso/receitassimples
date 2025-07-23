import Link from "next/link";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import RecipeCarousel from "@/components/RecipeCarousel";
import SequentialLoader from "@/components/SequentialLoader";
import CategoriesSection from "@/components/CategoriesSection";
import GoogleAd from "@/components/GoogleAd";

// Carregamento lazy para componentes não críticos
const FeaturedRecipes = dynamic(() => import("@/components/FeaturedRecipes"), {
  loading: () => (
    <div className="h-96 bg-gray-100 animate-pulse rounded-lg"></div>
  ),
});

export default function Home() {
  return (
    <>
      {/* Carrossel renderizado imediatamente - remova o prop onLoad */}
      <Suspense
        fallback={
          <div className="h-80 bg-gray-100 animate-pulse rounded-lg"></div>
        }
      >
        <RecipeCarousel />
      </Suspense>

      {/* Conteúdo posterior só carrega depois do carrossel */}
      <SequentialLoader>
        {/* Anúncios movidos para depois do conteúdo crítico */}
        {/* Versão desktop - centralizado */}
        <div className="hidden md:flex justify-center my-6 w-full">
          <GoogleAd
            slot="4749264723"
            width={728}
            height={90}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>

        {/* Versão mobile - centralizado */}
        <div className="flex md:hidden justify-center my-6 w-full">
          <GoogleAd
            slot="5507812628"
            width={300}
            height={250}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>
        <CategoriesSection />
         {/* Versão desktop - centralizado */}
        <div className="hidden md:flex justify-center my-6 w-full">
          <GoogleAd
            slot="4749264723"
            width={728}
            height={90}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>

        {/* Versão mobile - centralizado */}
        <div className="flex md:hidden justify-center my-6 w-full">
          <GoogleAd
            slot="5507812628"
            width={300}
            height={250}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>

        {/* Receitas em destaque */}
        <Suspense>
          <FeaturedRecipes />
        </Suspense>

        <div className="bg-white pb-12 text-center mt-8">
          <Link
            href="/receitas"
            className="inline-block px-8 py-3 bg-[#ff4800] text-white font-semibold rounded-full hover:bg-[#e63f00] transform hover:scale-105 transition-all duration-300 shadow-md"
          >
            Ver todas as receitas
          </Link>
        </div>

         {/* Versão desktop - centralizado */}
        <div className="hidden md:flex justify-center my-6 w-full">
          <GoogleAd
            slot="4749264723"
            width={728}
            height={90}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>

        {/* Versão mobile - centralizado */}
        <div className="flex md:hidden justify-center my-6 w-full">
          <GoogleAd
            slot="5507812628"
            width={300}
            height={250}
            display="block"
            style={{ margin: "0 auto" }}
          />
        </div>
      </SequentialLoader>
    </>
  );
}
