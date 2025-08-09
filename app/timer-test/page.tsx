import React from 'react';
import StepWithTimer from '@/components/StepWithTimer';

export default function TimerTestPage() {
  const testSteps = [
    "Aqueça o óleo em fogo médio por 5 minutos até ficar bem quente.",
    "Refogue a cebola durante 3 minutos até dourar bem.",
    "Adicione o alho e deixe cozinhar por 2 minutos sem deixar queimar.",
    "Ferva a água por 10 minutos em fogo alto.",
    "Asse no forno por 25 minutos ou até dourar.",
    "Deixe descansar por 15 minutos antes de servir.",
    "Cozinhe em banho-maria por 1 hora e 30 minutos.",
    "Bata na batedeira por 5 segundos apenas para incorporar.",
    "Esta etapa não tem tempo específico, apenas misture bem os ingredientes."
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Teste do Timer Embutido</h1>
      <p className="mb-8 text-gray-600">
        Esta página demonstra como os timers são detectados automaticamente nas receitas.
      </p>
      
      <div className="space-y-6">
        {testSteps.map((step, index) => (
          <div key={index} className="flex group">
            <div className="flex flex-col items-center mr-4">
              <div className="w-8 h-8 bg-blue-100 text-gray-500 rounded-full flex items-center justify-center font-semibold">
                {index + 1}
              </div>
              {index < testSteps.length - 1 && (
                <div className="w-0.5 h-full bg-blue-100 my-2" />
              )}
            </div>
            <StepWithTimer step={step} stepIndex={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
