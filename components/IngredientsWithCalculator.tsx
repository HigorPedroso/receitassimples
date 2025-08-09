'use client';
import { useState } from 'react';
import PortionCalculator from './PortionCalculator';
import GoogleAd from './GoogleAd';

interface IngredientsWithCalculatorProps {
  originalServings: number;
  originalIngredients: string[];
}

export default function IngredientsWithCalculator({ 
  originalServings, 
  originalIngredients
}: IngredientsWithCalculatorProps) {
  const [currentIngredients, setCurrentIngredients] = useState(originalIngredients);
  const [currentServings, setCurrentServings] = useState(originalServings);

  const handleCalculatedIngredients = (newIngredients: string[], newServings: number) => {
    setCurrentIngredients(newIngredients);
    setCurrentServings(newServings);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <svg
          className="w-6 h-6 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
        Ingredientes
        <span className="text-sm font-normal ml-auto text-gray-500">
          {currentServings} {currentServings === 1 ? 'porção' : 'porções'}
        </span>
      </h2>

      <PortionCalculator
        originalServings={originalServings}
        ingredients={originalIngredients}
        onCalculatedIngredients={handleCalculatedIngredients}
      />

      <ul className="space-y-3">
        {currentIngredients.map((ingredient: string, index: number) => (
          <li
            key={index}
            className="flex items-center p-2 hover:bg-gray-50 rounded-md group"
          >
            <input
              type="checkbox"
              className="w-5 h-5 mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="group-has-[input:checked]:line-through group-has-[input:checked]:text-gray-400">
              {ingredient.includes(":") ? (
                <>
                  <strong>{ingredient.split(":")[0]}</strong>
                  <br />
                  {ingredient.split(":")[1]}
                </>
              ) : (
                ingredient
              )}
            </span>
          </li>
        ))}
      </ul>

      <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 mx-auto mt-6">
        <img
          src={`https://res.cloudinary.com/dxhpovyg1/image/fetch/f_auto,q_auto,w_256,h_256,c_pad,b_white/${encodeURIComponent(
            "https://www.receitassimplesonline.com.br/images/chef_ingredientes.png"
          )}`}
          alt="Chef Ingredientes"
          className="object-contain w-full h-full"
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
          style={{ aspectRatio: "1/1" }}
        />
      </div>

      <div className="flex justify-center my-6">
        <GoogleAd
          slot="9003170668"
          style={{
            display: "inline-block",
            width: "300px",
            height: "250px",
          }}
        />
      </div>
    </div>
  );
}
