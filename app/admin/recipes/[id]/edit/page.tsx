'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

import { createClient } from '@supabase/supabase-js';
import { Category } from '@/types/recipe';

interface Recipe {
  id: number;
  title: string;
  description: string;
  imageUrl: string | null;
  ingredients: string[];
  steps: string[];
  preparationTime: number;
  cookingTime: number;
  servings: number;
  difficulty: string;
  calories: number;
  proteins: number;
  carbohydrates: number;
  categoryId: number;
  tips?: string;  // Add this line
}

export default function EditRecipe() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [steps, setSteps] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [idRecipe, setIdRecipe] = useState<Number>(0)

  // Update fetch logic to use id
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const [recipeRes, categoriesRes] = await Promise.all([
          fetch(`/api/recipe/${id}`),
          fetch('/api/categories')
        ]);

        if (!recipeRes.ok) throw new Error('Failed to fetch recipe');
        if (!categoriesRes.ok) throw new Error('Failed to fetch categories');

        const recipeData = await recipeRes.json();
        const categoriesData = await categoriesRes.json();

        setRecipe(recipeData);
        setCategories(categoriesData);
        setIngredients(recipeData.ingredients);
        setSteps(recipeData.steps);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipe) return;

    try {
      let imageUrl = recipe.imageUrl;
      
      if (selectedFile) {
        const supabase = createClient(
          'https://faiefzhkyqeeqjdomeje.supabase.co',
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhaWVmemhreXFlZXFqZG9tZWplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDM1NDUyNDIsImV4cCI6MjA1OTEyMTI0Mn0.Bw60GNSfzFc3Ge9ckuHgQNL5jmgFBEEI4BjcgZkTTz8'
        );

        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('recipe-images')
          .upload(fileName, selectedFile, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          throw new Error(`Failed to upload image: ${uploadError.message}`);
        }
        
        const { data: publicUrl } = supabase.storage
          .from('recipe-images')
          .getPublicUrl(fileName);

        imageUrl = publicUrl.publicUrl;
      }

      const response = await fetch(`/api/recipe/${recipe.slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        // In handleSubmit, modify the body
        body: JSON.stringify({
          ...recipe,
          imageUrl,
          description: recipe.description.replace(/\n/g, '<br>'),
          ingredients: ingredients.filter(i => i.trim() !== ''),
          steps: steps.filter(s => s.trim() !== ''),
          tips: recipe.tips || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update recipe');
      }
      router.push('/admin/recipes');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to update recipe');
    }
  };

  // Modify image input onChange to just store the file
  <input
    type="file"
    accept="image/*"
    className="hidden"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) {
        setSelectedFile(file);
      }
    }}
  />

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Edit Recipe</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipe Title</label>
              <input
                type="text"
                value={recipe.title}
                onChange={(e) => setRecipe({ ...recipe, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                placeholder="Enter recipe title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={recipe.description}
                onChange={(e) => setRecipe({ ...recipe, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800] whitespace-pre-line"
                placeholder="Brief description of the recipe"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipe Image</label>
              <div className="flex items-center space-x-6">
                <div className="shrink-0">
                  <div className="h-32 w-32 relative border rounded-lg overflow-hidden">
                    {recipe.imageUrl ? (
                      <Image
                        src={recipe.imageUrl}
                        alt="Recipe thumbnail"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-gray-50">
                        <svg className="h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
                <label className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                  <span>Select Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  value={recipe.categoryId}
                  onChange={(e) => setRecipe({ ...recipe, categoryId: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                <select
                  value={recipe.difficulty}
                  onChange={(e) => setRecipe({ ...recipe, difficulty: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                >
                  <option value="easy">Fácil</option>
                  <option value="medium">Médio</option>
                  <option value="hard">Difícil</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preparation Time (min)</label>
                <input
                  type="number"
                  value={recipe.preparationTime}
                  onChange={(e) => setRecipe({ ...recipe, preparationTime: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cooking Time (min)</label>
                <input
                  type="number"
                  value={recipe.cookingTime}
                  onChange={(e) => setRecipe({ ...recipe, cookingTime: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Servings</label>
                <input
                  type="number"
                  value={recipe.servings}
                  onChange={(e) => setRecipe({ ...recipe, servings: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
                <input
                  type="number"
                  value={recipe.calories}
                  onChange={(e) => setRecipe({ ...recipe, calories: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proteins (g)</label>
                <input
                  type="number"
                  value={recipe.proteins}
                  onChange={(e) => setRecipe({ ...recipe, proteins: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Carbohydrates (g)</label>
                <input
                  type="number"
                  value={recipe.carbohydrates}
                  onChange={(e) => setRecipe({ ...recipe, carbohydrates: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients</label>
            <div className="space-y-2">
              {ingredients.map((ingredient, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={ingredient}
                    onChange={(e) => {
                      const newIngredients = [...ingredients];
                      newIngredients[index] = e.target.value;
                      setIngredients(newIngredients);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                    placeholder="Add ingredient"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newIngredients = ingredients.filter((_, i) => i !== index);
                      setIngredients(newIngredients);
                    }}
                    className="px-3 py-2 text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setIngredients([...ingredients, ''])}
                className="text-[#ff4800] hover:text-[#ff4800]/90"
              >
                + Add Ingredient
              </button>
            </div>
          </div>

          {/* Steps */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Steps</label>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={step}
                    onChange={(e) => {
                      const newSteps = [...steps];
                      newSteps[index] = e.target.value;
                      setSteps(newSteps);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                    placeholder={`Step ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newSteps = steps.filter((_, i) => i !== index);
                      setSteps(newSteps);
                    }}
                    className="px-3 py-2 text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSteps([...steps, ''])}
                className="text-[#ff4800] hover:text-[#ff4800]/90"
              >
                + Add Step
              </button>
            </div>
          </div>

          {/* Tips */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cooking Tips</label>
            <textarea
              value={recipe.tips || ''}
              onChange={(e) => setRecipe({ ...recipe, tips: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800] whitespace-pre-line"
              placeholder="Add helpful tips for preparing this recipe"
              rows={4}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#ff4800] text-white rounded-lg hover:bg-[#ff4800]/90"
            >
              Update Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}