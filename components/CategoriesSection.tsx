import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const categories = [
  {
    id: 1,
    name: 'Fit',
    description: 'Receitas saudáveis',
    image: '/images/fitness.jpg',
  },
  {
    id: 2,
    name: 'Gourmet',
    description: 'Pratos sofisticados',
    image: '/images/gourmet.jpg',
  },
  {
    id: 3,
    name: "Não sabe cozinhar",
    description: 'Receitas fáceis',
    image: '/images/cant-cook.jpg',
  },
  {
    id: 4,
    name: 'Veggie',
    description: 'Sem produtos animais',
    image: '/images/veggie.jpg',
  },
];

export default function CategoriesSection() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <section 
      aria-label="Categorias de Receitas"
      className="w-[99vw] relative overflow-hidden -ml-[49.5vw] left-[50%] right-[50%] mr-[-49.5vw] mt-10"
    >
      <div className="absolute inset-0 bg-[#ff4800] md:w-[90vw]" />
      <div className="relative bg-[#ff4800] py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <header className="mb-6 md:mb-8">
            <h2 className="text-3xl font-bold text-white text-center">Categorias</h2>
          </header>
          
          <nav aria-label="Navegação de categorias">
            <ul className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 w-[95%] md:w-full mx-auto" role="list">
              {loading ? (
                [...Array(4)].map((_, index) => (
                  <li key={index} className="relative group" aria-hidden="true">
                    <div className="relative h-32 md:h-48 rounded-lg overflow-hidden shadow-md bg-white/20 animate-pulse">
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <div className="h-8 bg-white/30 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-white/30 rounded w-1/2"></div>
                      </div>
                    </div>
                  </li>
                ))
              ) : (
                categories.map((category) => (
                  <li key={category.id}>
                    <Link 
                      href={`/categoria/${category.id}`}
                      className="relative group block"
                      aria-label={`Ver receitas da categoria ${category.name}: ${category.description}`}
                    >
                      <article className="relative h-32 md:h-48 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <figure className="h-full">
                          <Image
                            src={category.image}
                            alt=""
                            fill
                            className="object-cover opacity-60 transition-all duration-300 group-hover:opacity-75 group-hover:scale-110"
                            aria-hidden="true"
                          />
                        </figure>
                        <div 
                          className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 md:px-4 transition-all duration-300"
                          style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
                        >
                          <h3 className="text-white font-bold text-2xl md:text-3xl transform group-hover:scale-110 transition-transform duration-300">
                            {category.name}
                          </h3>
                          <p className="text-white text-base md:text-lg mt-1 md:mt-2 opacity-80">
                            {category.description}
                          </p>
                        </div>
                      </article>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}