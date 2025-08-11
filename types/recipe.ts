import { StaticImport } from "next/dist/shared/lib/get-img-props";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  slug: string;
  imageUrl: string;
  category: {
    name: string;
    recipes?: Recipe[];
  };
  difficulty: string;
  preparationTime: number;
  cookingTime: number;
  servings: number;
  ingredients: string[];
  steps: string[];
  rating?: number;
  reviews?: number;
  calories?: number;
  proteins?: number;
  carbohydrates?: number;
  createdAt?: string;
  updatedAt?: string;
  author?: {
    name: string;
  };
  webStorySlug?: string;
  recipeExtra?: {
    faq: string;
    conteudo: string;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}