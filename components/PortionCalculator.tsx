'use client';
import { useState, useEffect } from 'react';

interface PortionCalculatorProps {
  originalServings: number;
  ingredients: string[];
  onCalculatedIngredients: (ingredients: string[], newServings: number) => void;
}

export default function PortionCalculator({ 
  originalServings, 
  ingredients, 
  onCalculatedIngredients 
}: PortionCalculatorProps) {
  const [selectedServings, setSelectedServings] = useState(originalServings);
  const [isOpen, setIsOpen] = useState(false);

  // Função para extrair números de uma string
  const extractNumbers = (text: string): { number: number; unit: string; rest: string } | null => {
    // Padrões comuns: "2 xícaras", "1/2 kg", "300g", "1,5 litros", etc.
    const patterns = [
      /^(\d+(?:[,.]\d+)?(?:\/\d+)?)\s*([a-zA-ZÀ-ÿ]+)(.*)$/i, // "2 xícaras de açúcar"
      /^(\d+(?:[,.]\d+)?(?:\/\d+)?)\s*([kg|g|ml|l|unidade|und|dente|colher|xícara|copo]+)(.*)$/i, // "300g de farinha"
      /^(\d+(?:[,.]\d+)?(?:\/\d+)?)(.*)$/i, // "2 ovos"
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        let number = parseFloat(match[1].replace(',', '.').replace('/', '.'));
        // Handle fractions like 1/2
        if (match[1].includes('/')) {
          const [num, den] = match[1].split('/');
          number = parseFloat(num) / parseFloat(den);
        }
        return {
          number,
          unit: match[2] || '',
          rest: match[3] || ''
        };
      }
    }
    return null;
  };

  // Função para calcular a nova quantidade
  const calculateNewAmount = (originalAmount: number, multiplier: number): string => {
    const newAmount = originalAmount * multiplier;
    
    // Se o resultado for um número inteiro ou muito próximo, mostra sem decimais
    if (Math.abs(newAmount - Math.round(newAmount)) < 0.01) {
      return Math.round(newAmount).toString();
    }
    
    // Para frações comuns, converte para fração
    if (Math.abs(newAmount - 0.5) < 0.01) return '1/2';
    if (Math.abs(newAmount - 1.5) < 0.01) return '1 1/2';
    if (Math.abs(newAmount - 2.5) < 0.01) return '2 1/2';
    if (Math.abs(newAmount - 0.25) < 0.01) return '1/4';
    if (Math.abs(newAmount - 0.75) < 0.01) return '3/4';
    if (Math.abs(newAmount - 1.25) < 0.01) return '1 1/4';
    if (Math.abs(newAmount - 1.75) < 0.01) return '1 3/4';
    if (Math.abs(newAmount - 0.33) < 0.02) return '1/3';
    if (Math.abs(newAmount - 0.67) < 0.02) return '2/3';
    
    // Senão, mostra com uma casa decimal
    return newAmount.toFixed(1).replace('.0', '');
  };

  // Função para recalcular ingredientes
  const calculateIngredients = (newServings: number): string[] => {
    const multiplier = newServings / originalServings;
    
    return ingredients.map(ingredient => {
      const extracted = extractNumbers(ingredient);
      
      if (extracted) {
        const newAmount = calculateNewAmount(extracted.number, multiplier);
        return `${newAmount}${extracted.unit ? ' ' + extracted.unit : ''}${extracted.rest}`;
      }
      
      // Se não conseguir extrair números, retorna o ingrediente original
      return ingredient;
    });
  };

  // Atualiza os ingredientes quando a porção muda
  useEffect(() => {
    const newIngredients = calculateIngredients(selectedServings);
    onCalculatedIngredients(newIngredients, selectedServings);
  }, [selectedServings]);

  const servingOptions = [2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Calculadora de Porções
        </h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
        >
          {isOpen ? 'Ocultar' : 'Ajustar'}
          <svg 
            className={`w-4 h-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-3">
            Receita original para <strong>{originalServings} {originalServings === 1 ? 'pessoa' : 'pessoas'}</strong>
          </p>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {servingOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedServings(option)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedServings === option
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-orange-100 border border-gray-200'
                }`}
              >
                {option} {option === 1 ? 'pessoa' : 'pessoas'}
              </button>
            ))}
          </div>

          {selectedServings !== originalServings && (
            <div className="bg-white rounded-lg p-3 border border-orange-200">
              <p className="text-sm font-medium text-orange-700 mb-2">
                ✨ Ingredientes ajustados para {selectedServings} {selectedServings === 1 ? 'pessoa' : 'pessoas'}
              </p>
              <p className="text-xs text-gray-500">
                Multiplicador aplicado: {(selectedServings / originalServings).toFixed(2)}x
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
