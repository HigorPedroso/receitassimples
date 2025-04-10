import { StaticImport } from "next/dist/shared/lib/get-img-props";

export interface Recipe {
  difficulty: string;
  cookingTime: any;
  preparationTime: any;
  imageUrl: string | StaticImport;
  slug: any;
  id: string;
  title: string;
  description: string;
  category: {
    name: string
  },
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  image: string;
  rating: number;
  reviews: number;
}