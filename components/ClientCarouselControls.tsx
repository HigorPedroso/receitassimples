'use client';

import { useState, useEffect, useRef } from 'react';

export default function ClientCarouselControls({ totalSlides }: { totalSlides: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
  
  // Efeito visual apenas acontece depois da hidratação - não afeta o LCP
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.style.transform = `translateX(-${currentIndex * (isMobile ? 100 : 33.33)}%)`;
    }
  }, [currentIndex, isMobile]);

  return (
    <>
      {/* Adicionando div para capturar eventos de toque */}
      <div 
        ref={carouselRef}
        className="carousel-container transition-transform duration-300 ease-in-out"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Conteúdo do carrossel aqui */}
      </div>
      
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

      <div 
        className="flex justify-center space-x-2 mt-4 md:hidden"
        role="tablist"
        aria-label="Indicadores do carrossel"
      >
        {[...Array(Math.ceil(totalSlides))].map((_, index) => (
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
    </>
  );
}