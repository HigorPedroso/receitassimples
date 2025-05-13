'use client';

import { useState, useEffect } from 'react';

export default function RecipeRating({ slug }: { slug: string }) {
  const [rating, setRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchRatings();
  }, [slug]); // Add slug as dependency since fetchRatings uses it

  const fetchRatings = async () => {
    const response = await fetch(`/api/recipe/${slug}/rating`);
    if (response.ok) {
      const data = await response.json();
      setAverageRating(data.average);
      setTotalRatings(data.total);
    }
  };

  const handleRating = async (value: number) => {
    if (hasRated || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/recipe/${slug}/rating`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: value }),
      });

      if (response.ok) {
        setRating(value);
        setHasRated(true);
        fetchRatings();
      }
    } catch (error) {
      console.error('Error submitting rating:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const StarIcon = ({ filled }: { filled: boolean }) => (
    <svg
      className={`w-8 h-8 ${filled ? 'text-yellow-400' : 'text-yellow-400'}`}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={filled ? "0" : "2"}
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  );

  return (
    <div className="mt-8">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">Avaliações</h2>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                disabled={hasRated || isSubmitting}
                className="text-2xl focus:outline-none transition-transform hover:scale-110 disabled:hover:scale-100"
              >
                <StarIcon filled={(star <= rating && hasRated) || star <= averageRating} />
              </button>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-lg font-semibold">
              {averageRating.toFixed(1)} de 5 estrelas
            </p>
            <p className="text-sm text-gray-600">
              {totalRatings} {totalRatings === 1 ? 'avaliação' : 'avaliações'}
            </p>
          </div>

          {hasRated && (
            <p className="text-sm text-green-600">
              Obrigado pela sua avaliação!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}