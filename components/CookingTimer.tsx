'use client';
import { useState, useEffect } from 'react';

interface CookingTimerProps {
  timeInMinutes: number;
  label: string;
}

export default function CookingTimer({ timeInMinutes, label }: CookingTimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeInMinutes * 60); // Convert to seconds
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setIsFinished(true);
            setIsRunning(false);
            // Play sound notification (if possible)
            if (typeof window !== 'undefined' && window.navigator && 'vibrate' in window.navigator) {
              window.navigator.vibrate([200, 100, 200]);
            }
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    setIsRunning(true);
    setIsFinished(false);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(timeInMinutes * 60);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    const totalSeconds = timeInMinutes * 60;
    return ((totalSeconds - timeLeft) / totalSeconds) * 100;
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center gap-2 p-2 rounded-lg border transition-colors ${
      isFinished 
        ? 'bg-green-50 border-green-200' 
        : isRunning 
        ? 'bg-orange-50 border-orange-200' 
        : 'bg-blue-50 border-blue-200'
    }`}>
      {/* Timer Display */}
      <div className="flex items-center gap-2">
        <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          isFinished
            ? 'bg-green-500 text-white'
            : isRunning
            ? 'bg-orange-500 text-white'
            : 'bg-blue-500 text-white'
        }`}>
          {isFinished ? '✓' : isRunning ? '⏳' : '⏱️'}
        </div>
        
        <span className={`font-mono text-xs sm:text-sm font-semibold ${
          isFinished ? 'text-green-700' : isRunning ? 'text-orange-700' : 'text-blue-700'
        }`}>
          {formatTime(timeLeft)}
        </span>
        
        <span className="text-xs text-gray-500 hidden sm:inline">({label})</span>
      </div>

      {/* Progress Bar */}
      {isRunning || isFinished ? (
        <div className="w-full sm:w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${
              isFinished ? 'bg-green-500' : 'bg-orange-500'
            }`}
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      ) : null}

      {/* Controls */}
      <div className="flex gap-1 flex-wrap">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className={`px-2 py-1 text-xs rounded font-medium transition-colors touch-manipulation ${
              isFinished
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {isFinished ? 'Refazer' : 'Iniciar'}
          </button>
        ) : (
          <button
            onClick={pauseTimer}
            className="px-2 py-1 text-xs rounded font-medium bg-orange-500 hover:bg-orange-600 text-white transition-colors touch-manipulation"
          >
            Pausar
          </button>
        )}
        
        <button
          onClick={resetTimer}
          className="px-2 py-1 text-xs rounded font-medium bg-gray-300 hover:bg-gray-400 text-gray-700 transition-colors touch-manipulation"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
