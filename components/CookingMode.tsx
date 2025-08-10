'use client';
import { useState, useEffect } from 'react';
import { Recipe } from '@/types/recipe';
import StepWithTimer from './StepWithTimer';

interface CookingModeProps {
  recipe: Recipe;
}

export default function CookingMode({ recipe }: CookingModeProps) {
  const [cookMode, setCookMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Funções de navegação do modo cozinhar
  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, recipe.steps.length - 1));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const enterCookMode = () => {
    setCookMode(true);
    setCurrentStep(0);
    document.body.style.overflow = "hidden";
  };

  const exitCookMode = () => {
    setCookMode(false);
    document.body.style.overflow = "";
  };

  // Event listeners para teclado
  useEffect(() => {
    if (!cookMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
          e.preventDefault();
          nextStep();
          break;
        case "ArrowLeft":
          e.preventDefault();
          prevStep();
          break;
        case "Escape":
          e.preventDefault();
          exitCookMode();
          break;
        case "d":
        case "D":
          e.preventDefault();
          setDarkMode((prev) => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cookMode]); // Removido darkMode da dependência já que usamos função de atualização

  // Cleanup ao desmontar
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {/* Botão para ativar o Modo Cozinhar */}
      <button
        onClick={enterCookMode}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
      >
        <span className="text-xl">🍳</span>
        Modo Cozinhar (Tela Cheia)
      </button>

      {/* Overlay do Modo Cozinhar */}
      {cookMode && (
        <div
          className={`fixed inset-0 z-50 flex flex-col ${
            darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              nextStep();
            }
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-3 md:p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
              <button
                onClick={exitCookMode}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h1 className="text-sm md:text-xl font-semibold truncate">
                {recipe.title}
              </h1>
            </div>
            
            <div className="flex items-center gap-1 md:gap-3 flex-shrink-0">
              {/* Botão de compartilhamento WhatsApp - Responsivo */}
              <button
                onClick={() => {
                  const message = encodeURIComponent(`🍽️ Estou cozinhando: ${recipe.title}\n\nVeja a receita: ${
                    process.env.NODE_ENV === 'production' 
                      ? 'https://www.receitassimplesonline.com.br'
                      : 'http://localhost:3000'
                  }/receita/${recipe.slug}`);
                  window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                title="Compartilhar no WhatsApp"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.786"/>
                </svg>
              </button>
              
              {/* Botão modo escuro */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                title="Alternar modo escuro (D)"
              >
                {darkMode ? (
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
              
              <div className="text-xs md:text-sm font-medium whitespace-nowrap">
                {currentStep + 1}/{recipe.steps.length}
              </div>
            </div>
          </div>

          {/* Conteúdo Principal */}
          <div className="flex-1 flex flex-col justify-center p-3 md:p-6 max-w-4xl mx-auto">
            <div className="text-center mb-4 md:mb-8">
              <div className="text-4xl md:text-6xl font-bold text-orange-500 mb-2">
                {currentStep + 1}
              </div>
              <div className="text-sm md:text-lg text-gray-600 dark:text-gray-400">
                Passo {currentStep + 1} de {recipe.steps.length}
              </div>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4 md:p-8 mb-4 md:mb-8 border border-gray-200 dark:border-gray-700">
              <div className="text-base md:text-xl lg:text-2xl leading-relaxed text-center text-gray-800 dark:text-gray-200">
                <StepWithTimer step={recipe.steps[currentStep]} cookingMode={true} />
              </div>
            </div>

            {/* Barra de Progresso */}
            <div className="mb-4 md:mb-8">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentStep + 1) / recipe.steps.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Dica de Navegação - Ocultar em mobile muito pequeno */}
            <div className="hidden sm:block text-center text-gray-500 dark:text-gray-400 text-xs md:text-sm">
              <p>Toque na tela ou use as setas → ← para navegar</p>
              <p className="hidden md:block">Pressione ESC para sair • D para modo escuro</p>
            </div>
          </div>

          {/* Controles de Navegação */}
          <div className="flex items-center justify-between p-3 md:p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-1 md:gap-2 px-3 md:px-6 py-2 md:py-3 bg-gray-200 dark:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200 text-sm md:text-base"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Anterior</span>
            </button>

            <div className="flex items-center gap-1 md:gap-2 max-w-xs overflow-x-auto">
              {recipe.steps.map((_, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-colors flex-shrink-0 ${
                    index === currentStep
                      ? "bg-orange-500"
                      : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={currentStep === recipe.steps.length - 1 ? exitCookMode : nextStep}
              className="flex items-center gap-1 md:gap-2 px-3 md:px-6 py-2 md:py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm md:text-base"
            >
              <span className="hidden sm:inline">{currentStep === recipe.steps.length - 1 ? "Finalizar" : "Próximo"}</span>
              <span className="sm:hidden">{currentStep === recipe.steps.length - 1 ? "✓" : "→"}</span>
              <svg className="w-4 h-4 md:w-5 md:h-5 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={currentStep === recipe.steps.length - 1 ? "M5 13l4 4L19 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
