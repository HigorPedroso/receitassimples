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
        <div className="hidden md:block justify-center my-6">
          <GoogleAd
            slot="4749264723"
            style={{
              margin: "0 auto",
              width: "728px",
              height: "90px",
            }}
          />
        </div>

        <div className="block md:hidden justify-center my-6">
          <GoogleAd
            slot="5507812628"
            style={{
              margin: "0 auto",
              width: "300px",
              height: "250px",
            }}
          />
        </div>
        <CategoriesSection />
        <div className="hidden md:block justify-center my-6">
          <GoogleAd
            slot="4749264723"
            style={{
              margin: "0 auto",
              width: "728px",
              height: "90px",
            }}
          />
        </div>

        <div className="block md:hidden justify-center my-6">
          <GoogleAd
            slot="5507812628"
            style={{
              margin: "0 auto",
              width: "300px",
              height: "250px",
            }}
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

        <div className="hidden md:block justify-center my-6">
          <GoogleAd
            slot="4749264723"
            style={{
              margin: "0 auto",
              width: "728px",
              height: "90px",
            }}
          />
        </div>

        <div className="block md:hidden justify-center my-6">
          <GoogleAd
            slot="5507812628"
            style={{
              margin: "0 auto",
              width: "300px",
              height: "250px",
            }}
          />
        </div>
      </SequentialLoader>
    </>
  );
}
