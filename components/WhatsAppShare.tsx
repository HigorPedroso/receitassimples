'use client';
import { useState } from 'react';
import { Recipe } from '@/types/recipe';

interface WhatsAppShareProps {
  recipe: Recipe;
  isFixed?: boolean; // Se true, mostra como botão fixo
}

export default function WhatsAppShare({ recipe, isFixed = false }: WhatsAppShareProps) {
  const [isSharing, setIsSharing] = useState(false);

  // Função para gerar mensagem otimizada para WhatsApp
  const generateWhatsAppMessage = (): string => {
    const siteUrl = process.env.NODE_ENV === 'production' 
      ? 'https://www.receitassimplesonline.com.br'
      : 'http://localhost:3000';
    
    const recipeUrl = `${siteUrl}/receita/${recipe.slug}`;
    
    // Emojis e formatação para tornar a mensagem mais atrativa
    const message = `🍽️ *${recipe.title}* 🍽️

📝 ${recipe.description}

⏱️ Tempo total: ${(recipe.preparationTime || 0) + (recipe.cookingTime || 0)} minutos
👥 Serve: ${recipe.servings} pessoas
📊 Dificuldade: ${
  recipe.difficulty === 'easy' ? 'Fácil 😊' : 
  recipe.difficulty === 'medium' ? 'Médio 🤔' : 
  'Difícil 😰'
}

🔗 Veja a receita completa com passo a passo:
${recipeUrl}

#ReceitasSimples #Culinária`;

    return encodeURIComponent(message);
  };

  // Função para compartilhar no WhatsApp
  const shareToWhatsApp = async () => {
    setIsSharing(true);
    
    try {
      const message = generateWhatsAppMessage();
      const whatsappUrl = `https://api.whatsapp.com/send?text=${message}`;
      
      // Abre no WhatsApp
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      console.error('Erro ao compartilhar no WhatsApp:', error);
    } finally {
      setTimeout(() => setIsSharing(false), 1000);
    }
  };

  // Botão fixo (flutuante)
  if (isFixed) {
    return (
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40">
        <button
          onClick={shareToWhatsApp}
          disabled={isSharing}
          className="bg-green-500 hover:bg-green-600 text-white p-3 md:p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 disabled:opacity-75 disabled:transform-none group animate-bounce hover:animate-none"
          title="Compartilhar no WhatsApp"
        >
          {isSharing ? (
            <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg 
              className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.786"/>
            </svg>
          )}
        </button>
        
        {/* Tooltip aprimorado - Responsivo */}
        <div className="absolute bottom-full right-0 mb-2 md:mb-3 px-2 md:px-3 py-1 md:py-2 bg-gray-900 text-white text-xs md:text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap transform group-hover:-translate-y-1">
          🚀 Compartilhar no WhatsApp
          <div className="absolute top-full right-3 md:right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
        </div>
        
        {/* Efeito de pulso - Reduzido em mobile */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 pointer-events-none" 
             style={{ animationDuration: '3s', animationIterationCount: '3' }}></div>
      </div>
    );
  }

  // Botão normal (inline)
  return (
    <button
      onClick={shareToWhatsApp}
      disabled={isSharing}
      className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 md:px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg disabled:opacity-75 w-full md:w-auto text-sm md:text-base"
    >
      {isSharing ? (
        <>
          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span className="hidden sm:inline">Compartilhando...</span>
        </>
      ) : (
        <>
          <svg 
            className="w-4 h-4 md:w-5 md:h-5" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.786"/>
          </svg>
          <span>
            <span className="hidden sm:inline">Compartilhar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </span>
        </>
      )}
    </button>
  );
}
