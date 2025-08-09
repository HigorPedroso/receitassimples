'use client';
import React, { useState } from 'react';
import StepWithTimer from '@/components/StepWithTimer';

export default function TimerDebug() {
  const [testText, setTestText] = useState("Refogue a cebola por 5 minutos até dourar.");

  const testCases = [
    "Cozinhe por 10 minutos em fogo médio.",
    "Deixe descansar 15 minutos antes de servir.",
    "Asse por 25 minutos no forno pré-aquecido.",
    "Ferva a água durante 8 minutos.",
    "Refogue por 3 minutos até dourar.",
    "Bata por 30 segundos na batedeira.",
    "Cozinhe em banho-maria por 1 hora e 30 minutos.",
    "Esta receita não tem tempo específico.",
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Debug do Timer Embutido</h1>
      
      <div className="mb-8 p-4 bg-gray-100 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Teste Personalizado</h2>
        <textarea
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4 h-20"
          placeholder="Digite uma instrução com tempo..."
        />
        <div className="border p-4 bg-white rounded">
          <StepWithTimer step={testText} stepIndex={0} />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Casos de Teste</h2>
        {testCases.map((testCase, index) => (
          <div key={index} className="border p-4 bg-white rounded-lg">
            <div className="text-sm text-gray-500 mb-2">Caso {index + 1}:</div>
            <StepWithTimer step={testCase} stepIndex={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
