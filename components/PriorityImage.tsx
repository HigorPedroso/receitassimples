import prisma from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';

export default async function PriorityImage() {
  // Buscar a receita mais recente ou com mais visualizações
  const featuredRecipe = await prisma.recipe.findFirst({
    orderBy: { id: 'desc' },  // Ordenando pelo mais recente
    include: {
      views: true,  // Incluindo relacionamento de views
    },
  });
  
  if (!featuredRecipe) return null;
  
  return (
    <Link href={`/receita/${featuredRecipe.slug}`}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg shadow-lg">
        <Image
          src={featuredRecipe.imageUrl || '/images/default-recipe.jpg'}
          alt={featuredRecipe.title}
          fill
          priority={true}
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 flex items-end p-4">
          <h2 className="text-xl md:text-2xl font-bold text-white">{featuredRecipe.title}</h2>
        </div>
      </div>
    </Link>
  );
}