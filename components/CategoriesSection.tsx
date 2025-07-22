'use client';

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
        name: 'Não sabe cozinhar',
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
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Detectar se é dispositivo móvel
        setIsMobile(window.innerWidth < 768);
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);

        // Reduzido o tempo de carregamento
        setTimeout(() => {
            setLoading(false);
        }, 800);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        // Envolvemos a seção em uma div que controla o espaçamento vertical
        <div className="mt-4 mb-12 md:mb-16"> {/* Adicionado margin-bottom adequado */}
            <section
                aria-label="Categorias de Receitas"
                className="bg-[#ff4800] w-full py-8 md:py-12 overflow-hidden"
                style={{
                    width: '99.5vw', // Forçar largura de viewport
                    position: 'relative', // Para manter contexto de posicionamento
                    left: '50%', // Centralizar
                    right: '50%', // Centralizar
                    marginLeft: '-50vw', // Técnica de full-bleed
                    marginRight: '-50vw', // Técnica de full-bleed
                    boxSizing: 'border-box', // Para manter cálculos de largura corretos
                }}
            >
                <div className="max-w-6xl mx-auto px-4">
                    <header className="mb-6 md:mb-8">
                        <h2 className="text-3xl font-bold text-white text-center">
                            Categorias
                        </h2>
                    </header>

                    <nav aria-label="Navegação de categorias">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {loading ? (
                                [...Array(4)].map((_, index) => (
                                    <li
                                        key={index}
                                        className="relative group"
                                        aria-hidden="true"
                                    >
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
                                    <li key={category.id} className="flex justify-center">
                                        <Link
                                            href={`/categoria/${category.id}`}
                                            className="relative group block w-full max-w-sm"
                                            aria-label={`Ver receitas da categoria ${category.name}: ${category.description}`}
                                        >
                                            <article className="relative h-32 md:h-48 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                                <figure className="h-full w-full">
                                                    <Image
                                                        src={category.image}
                                                        alt={`Categoria ${category.name}`}
                                                        fill
                                                        sizes="(max-width: 640px) 90vw, (max-width: 768px) 45vw, 23vw"
                                                        quality={isMobile ? 50 : 60}
                                                        className="object-cover opacity-60 transition-all duration-300 group-hover:opacity-75 group-hover:scale-110"
                                                        loading="lazy"
                                                        placeholder="blur"
                                                        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNDAwIDMwMCI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiNmZjQ4MDAzMCIvPjwvc3ZnPg=="
                                                    />
                                                </figure>

                                                <div
                                                    className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 md:px-4 transition-all duration-300"
                                                    style={{
                                                        backgroundColor: 'rgba(0, 0, 0, 0.75)',
                                                    }}
                                                >
                                                    <h3 className="text-white font-bold text-xl md:text-3xl transform group-hover:scale-110 transition-transform duration-300">
                                                        {category.name}
                                                    </h3>
                                                    <p className="text-white text-sm md:text-lg mt-1 md:mt-2 opacity-80">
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
            </section>
        </div>
    );
}