import Image from 'next/image';
import Link from 'next/link';

interface Recipe {
  id: number;
  title: string;
  slug: string;
  imageUrl: string;
  description: string;
  difficulty: string;
  preparationTime: number;
  cookingTime: number;
  category: {
    name: string;
  };
}

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/receita/${recipe.slug}`} className="group">
      <article className="bg-white rounded-lg shadow-sm overflow-hidden transition-transform duration-200 hover:-translate-y-1">
        <div className="relative h-48 w-full">
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-2 group-hover:text-[#ff4800] transition-colors">
            {recipe.title}
          </h2>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {recipe.description.replace(/<br>/g, ' ')}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{recipe.category.name}</span>
            <span>
              {recipe.difficulty === 'easy' ? 'Fácil' : 
               recipe.difficulty === 'medium' ? 'Médio' : 'Difícil'} • {
                recipe.preparationTime + recipe.cookingTime
              }min
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}