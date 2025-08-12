"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { Author, Category } from "@prisma/client";
import Image from "next/image";
import TiptapEditor from "@/components/TiptapEditor";

export default function CreateRecipe() {
  const router = useRouter();

  // Add authors state
  const [authors, setAuthors] = useState([]);
  // Combine all state declarations at the top
  const [categories, setCategories] = useState<Category[]>([]);
  const [ingredients, setIngredients] = useState([""]);
  const [steps, setSteps] = useState([""]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  // Add tips to formData state
  // Update formData state to include isAirfryer
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    slug: "",
    cookingTime: 0,
    preparationTime: 0,
    servings: 1,
    difficulty: "easy",
    calories: 0,
    proteins: 0,
    carbohydrates: 0,
    categoryId: "",
    authorId: "",
    tips: "",
    isAirfryer: false,
    faq: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // Adicione este estado junto com os outros no topo do componente

  // Add authors fetch to useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesResponse, authorsResponse] = await Promise.all([
          fetch("/api/categories"),
          fetch("/api/admin/users"),
        ]);

        if (!categoriesResponse.ok)
          throw new Error("Failed to fetch categories");
        if (!authorsResponse.ok) throw new Error("Failed to fetch authors");

        const categoriesData = await categoriesResponse.json();
        const authorsData = await authorsResponse.json();

        setCategories(categoriesData);
        setAuthors(authorsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/--+/g, "-")
      .trim();
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "title") {
      setFormData((prev) => ({
        ...prev,
        title: value,
        slug: generateSlug(value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Ativa o estado de carregamento
    setIsSubmitting(true);

    try {
      // Validate required fields
      if (!formData.title.trim()) {
        throw new Error("Title is required");
      }
      if (!formData.categoryId) {
        throw new Error("Category is required");
      }
      if (ingredients.filter((i) => i.trim()).length === 0) {
        throw new Error("At least one ingredient is required");
      }
      if (steps.filter((s) => s.trim()).length === 0) {
        throw new Error("At least one step is required");
      }

      let imageUrl = "";

      if (imageFile) {
        const supabase = createClient(
          "https://faiefzhkyqeeqjdomeje.supabase.co",
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhaWVmemhreXFlZXFqZG9tZWplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDM1NDUyNDIsImV4cCI6MjA1OTEyMTI0Mn0.Bw60GNSfzFc3Ge9ckuHgQNL5jmgFBEEI4BjcgZkTTz8"
        );

        try {
          const fileExt = imageFile.name.split(".").pop();
          const slug = generateSlug(formData.title);
          const fileName = `${slug}-${Date.now()}.${fileExt}`;

          const { error: uploadError } = await supabase.storage
            .from("recipe-images") // Make sure this matches your bucket name exactly
            .upload(fileName, imageFile, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            throw new Error(`Failed to upload image: ${uploadError.message}`);
          }

          // Get the public URL
          const { data: publicUrl } = supabase.storage
            .from("recipe-images")
            .getPublicUrl(fileName);

          imageUrl = publicUrl.publicUrl;
        } catch (uploadError) {
          console.error("Upload error:", uploadError);
          throw new Error("Failed to upload image. Please try again.");
        }
      }

      // In your handleSubmit function, before the fetch call:
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          description: formData.description, // Não converter quebras de linha para HTML puro
          tips: formData.tips.replace(/\n/g, "<br>"),
          slug: formData.slug,
          ingredients: ingredients.filter((i) => i.trim() !== ""),
          steps: steps.filter((s) => s.trim() !== ""),
          imageUrl,
          airfryer: formData.isAirfryer,
          faq: formData.faq, // Não converter quebras de linha para HTML puro
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || "Failed to create recipe");
      }

      router.push("/admin/recipes");
    } catch (error) {
      console.error(
        "Error:",
        error instanceof Error ? error.message : "Unknown error occurred"
      );
      // You might want to add some UI feedback here
      alert(error instanceof Error ? error.message : "Failed to create recipe");
    } finally {
      // Desativa o estado de carregamento quando terminar (mesmo em caso de erro)
      setIsSubmitting(false);
    }
  };

  const handleGenerateFromAI = async () => {
    try {
      if (!formData.title.trim()) {
        alert("Digite um título para gerar os dados com IA.");
        return;
      }

      setIsGenerating(true); // Ativa o estado de carregamento

      const res = await fetch("/api/ai/generate-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: formData.title }),
      });

      if (!res.ok) throw new Error("Erro ao gerar dados com IA.");

      const data = await res.json();

      setFormData((prev) => ({
        ...prev,
        title: data.title,
        description: data.description || "",
        cookingTime: data.cookingTime || 0,
        preparationTime: data.preparationTime || 0,
        servings: data.servings || 1,
        calories: data.calories || 0,
        proteins: data.proteins || 0,
        carbohydrates: data.carbohydrates || 0,
        tips: data.tips || "",
        isAirfryer: data.isAirfryer || false,
        faq: data.faq || "",
      }));

      setIngredients(data.ingredients || [""]);
      setSteps(data.steps || [""]);
    } catch (err) {
      console.error(err);
      alert("Erro ao gerar receita com IA");
    } finally {
      setIsGenerating(false); // Desativa o estado de carregamento quando terminar
    }
  };

  // Single return statement with JSX
  return (
    <div className="h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Create New Recipe</h1>
        {/* Remove the button from here since it's already in the form */}
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recipe Title
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                  placeholder="Enter recipe title"
                />
                <button
                  type="button"
                  onClick={handleGenerateFromAI}
                  disabled={isGenerating}
                  className={`whitespace-nowrap px-4 py-2 ${
                    isGenerating ? "bg-[#ff6830]" : "bg-[#ff4800]"
                  } text-white rounded-lg hover:bg-[#ff4800]/90 relative min-w-[120px] transition-colors`}
                >
                  {isGenerating ? (
                    <>
                      <span className="opacity-0">Gerar com IA</span>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      </div>
                    </>
                  ) : (
                    "Gerar com IA"
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <TiptapEditor
                key={formData.description}
                content={formData.description}
                onChange={(content) => setFormData((prev) => ({ ...prev, description: content }))}
                placeholder="Descrição detalhada da receita. Use títulos, listas, links, etc."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Author
                </label>
                <select
                  name="authorId"
                  value={formData.authorId}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                >
                  <option value="">Select Author</option>
                  {authors.map((author: Author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Difficulty
                </label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                >
                  <option value="Fácil">Fácil</option>
                  <option value="Médio">Médio</option>
                  <option value="Difícil">Difícil</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Airfryer Recipe
                </label>
                <select
                  name="isAirfryer"
                  value={formData.isAirfryer.toString()}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isAirfryer: e.target.value === "true",
                    }))
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preparation Time (min)
                </label>
                <input
                  type="number"
                  name="preparationTime"
                  value={formData.preparationTime}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cooking Time (min)
                </label>
                <input
                  type="number"
                  name="cookingTime"
                  value={formData.cookingTime}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Servings
                </label>
                <input
                  type="number"
                  name="servings"
                  value={formData.servings}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Calories
                </label>
                <input
                  type="number"
                  name="calories"
                  value={formData.calories}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proteins (g)
                </label>
                <input
                  type="number"
                  name="proteins"
                  value={formData.proteins}
                  onChange={handleInputChange}
                  step="0.1"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Carbohydrates (g)
                </label>
                <input
                  type="number"
                  name="carbohydrates"
                  value={formData.carbohydrates}
                  onChange={handleInputChange}
                  step="0.1"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ingredients
            </label>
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
                  {ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newIngredients = ingredients.filter(
                          (_, i) => i !== index
                        );
                        setIngredients(newIngredients);
                      }}
                      className="px-3 py-2 text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setIngredients([...ingredients, ""])}
                className="text-[#ff4800] hover:text-[#ff4800]/80"
              >
                + Add Ingredient
              </button>
            </div>
          </div>

          {/* Steps */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preparation Steps
            </label>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-2">
                  <textarea
                    value={step}
                    onChange={(e) => {
                      const newSteps = [...steps];
                      newSteps[index] = e.target.value;
                      setSteps(newSteps);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
                    placeholder={`Step ${index + 1}`}
                    rows={2}
                  />
                  {steps.length > 1 && (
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
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setSteps([...steps, ""])}
                className="text-[#ff4800] hover:text-[#ff4800]/80"
              >
                + Add Step
              </button>
            </div>
          </div>

          {/* Tips */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cooking Tips
            </label>
            <textarea
              name="tips"
              value={formData.tips}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
              placeholder="Add helpful tips for preparing this recipe"
              rows={4}
            />
            </div>

          {/* FAQ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              FAQ
            </label>
            <TiptapEditor
                key={formData.faq}
                content={formData.faq}
                onChange={(content) => setFormData((prev) => ({ ...prev, faq: content }))}
                placeholder="Perguntas frequentes sobre esta receita. Use headings (H2, H3) para perguntas e parágrafos para respostas."
            />
          </div>          {/* Recipe Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipe Image
            </label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <input
                type="file"
                id="recipe-image"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
              <label htmlFor="recipe-image" className="cursor-pointer">
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Recipe preview"
                    width={300}
                    height={200}
                    className="max-w-xs mx-auto mb-4 object-contain"
                  />
                ) : (
                  <div className="text-[#ff4800] hover:text-[#ff4800]/80">
                    Click to upload or drag and drop
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  PNG, JPG up to 10MB
                </p>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/admin/recipes"
              className="px-6 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${
                isSubmitting ? "bg-[#ff6830]" : "bg-[#ff4800]"
              } text-white px-6 py-2 rounded-lg hover:bg-[#ff4800]/90 relative min-w-[150px] transition-colors`}
            >
              {isSubmitting ? (
                <>
                  <span className="opacity-0">Publish Recipe</span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  </div>
                </>
              ) : (
                "Publish Recipe"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
