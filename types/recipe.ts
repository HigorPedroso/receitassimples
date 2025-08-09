import { StaticImport } from "next/dist/shared/lib/get-img-props";
import { ReactNode } from "react";

export interface Recipe {
  time: ReactNode;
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
  nutrition?: {
    calories: number;
    fat: number;
    protein: number;
    carbohydrates: number;
  },
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
  steps: string[];
  image: string;
  rating: number;
  reviews: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}