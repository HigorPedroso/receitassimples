'use client';

import { useState, useEffect, useRef } from 'react';

export default function SequentialLoader({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Quando o carrossel se torna visível (ou já está visível)
        if (entry.isIntersecting) {
          // Aguarde um curto período para garantir que o carrossel foi renderizado
          setTimeout(() => {
            setVisible(true);
          }, 300);
          
          // Desconecte o observer depois de acionado
          observer.disconnect();
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1 // 10% do elemento precisa estar visível
      }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => {
      observer.disconnect();
    };
  }, []);
  
  return (
    <>
      {/* Elemento de marcação invisível que será observado */}
      <div ref={ref} className="h-0 w-0 overflow-hidden"></div>
      
      {/* Renderiza o conteúdo filho apenas quando o marcador for visível */}
      {visible && children}
    </>
  );
}