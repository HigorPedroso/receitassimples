export interface Recipe {
  id: number
  title: string
  description: string
  ingredients: string[]
  steps: string[]
  cooking_time: number
  preparation_time: number
  servings: number
  difficulty: 'easy' | 'medium' | 'hard'
  calories: number
  proteins: number
  carbohydrates: number
  author_id: number
  category_id: number
  image_url: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: number
  name: string
  created_at: string
}