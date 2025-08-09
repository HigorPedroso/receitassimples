'use client';
import CookingTimer from './CookingTimer';

interface StepWithTimerProps {
  step: string;
  stepIndex?: number; // Marcando como opcional já que não estamos usando atualmente
  cookingMode?: boolean; // Indica se está sendo usado no modo cozinhar
}

export default function StepWithTimer({ step, cookingMode = false }: StepWithTimerProps) {
  // Função para extrair tempos do texto
  const extractTimeFromStep = (text: string): { time: number; label: string } | null => {
    // Padrões para detectar tempo em minutos e segundos
    const patterns = [
      // Minutos
      { regex: /(\d+)\s*minutos?/gi, multiplier: 1 },
      { regex: /(\d+)\s*mins?/gi, multiplier: 1 },
      { regex: /por\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /durante\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /cozinhe?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /deixe?\s*(?:descansar|repousar)\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /asse?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /ferva?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /refogue?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /doure?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /frite?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      { regex: /grelhe?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 1 },
      
      // Segundos (convertidos para minutos decimais)
      { regex: /(\d+)\s*segundos?/gi, multiplier: 1/60 },
      { regex: /(\d+)\s*segs?/gi, multiplier: 1/60 },
      
      // Horas (convertidas para minutos)
      { regex: /(\d+)\s*horas?/gi, multiplier: 60 },
      { regex: /(\d+)\s*hrs?/gi, multiplier: 60 },
      
      // Combinações como "1 hora e 30 minutos"
      { regex: /(\d+)\s*horas?\s*e\s*(\d+)\s*min(?:utos?)?/gi, multiplier: 'combined' }
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern.regex);
      if (match) {
        if (pattern.multiplier === 'combined') {
          // Para padrões combinados como "1 hora e 30 minutos"
          const hours = parseInt(match[1] || '0');
          const minutes = parseInt(match[2] || '0');
          const totalMinutes = hours * 60 + minutes;
          if (totalMinutes > 0 && totalMinutes <= 300) { // Limite de 5 horas
            return {
              time: totalMinutes,
              label: totalMinutes >= 60 
                ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                : `${totalMinutes} min`
            };
          }
        } else {
          const timeValue = parseInt(match[1] || match[0].match(/\d+/)?.[0] || '0');
          const totalMinutes = Math.round(timeValue * (pattern.multiplier as number));
          
          if (totalMinutes > 0 && totalMinutes <= 300) { // Limite de 5 horas
            return {
              time: totalMinutes,
              label: totalMinutes >= 60 
                ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                : totalMinutes < 1 
                ? `${Math.round(totalMinutes * 60)}s`
                : `${totalMinutes} min`
            };
          }
        }
      }
    }
    
    return null;
  };

  // Função para dividir o texto em partes, identificando onde inserir o timer
  const renderStepWithTimer = (text: string) => {
    const timeInfo = extractTimeFromStep(text);
    
    if (!timeInfo) {
      return <span>{text}</span>;
    }

    // Encontra onde o tempo é mencionado no texto
    const patterns = [
      /(\d+)\s*minutos?/gi,
      /(\d+)\s*mins?/gi,
      /por\s*(\d+)\s*min(?:utos?)?/gi,
      /durante\s*(\d+)\s*min(?:utos?)?/gi,
      /cozinhe?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /deixe?\s*(?:descansar|repousar)\s*(\d+)\s*min(?:utos?)?/gi,
      /asse?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /ferva?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /refogue?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /doure?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /frite?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /grelhe?\s*(?:por)?\s*(\d+)\s*min(?:utos?)?/gi,
      /(\d+)\s*segundos?/gi,
      /(\d+)\s*segs?/gi,
      /(\d+)\s*horas?/gi,
      /(\d+)\s*hrs?/gi,
      /(\d+)\s*horas?\s*e\s*(\d+)\s*min(?:utos?)?/gi,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match.index !== undefined) {
        const beforeTimer = text.substring(0, match.index + match[0].length);
        const afterTimer = text.substring(match.index + match[0].length);
        
        return (
          <span>
            {beforeTimer}
            <div className="my-2">
              <CookingTimer 
                timeInMinutes={timeInfo.time} 
                label={timeInfo.label}
              />
            </div>
            {afterTimer}
          </span>
        );
      }
    }

    // Se não conseguir posicionar exatamente, adiciona no final
    return (
      <span>
        {text}
        <div className="mt-2">
          <CookingTimer 
            timeInMinutes={timeInfo.time} 
            label={timeInfo.label}
          />
        </div>
      </span>
    );
  };

  return (
    <div className={`flex-1 p-4 rounded-lg transition-colors ${
      cookingMode 
        ? 'bg-transparent' // No modo cozinhar, deixa o container pai controlar o fundo
        : 'bg-gray-50 group-hover:bg-gray-100' // Na página normal, aplica fundo cinza
    }`}>
      {renderStepWithTimer(step)}
    </div>
  );
}
