import {
  MealApiItem,
  MealDetail,
  MealIngredient,
  MealSummary,
} from '../types';

function safeValue(value: string | null | undefined): string {
  return value?.trim() ?? '';
}

export function mapMealToSummary(meal: MealApiItem): MealSummary {
  return {
    id: meal.idMeal,
    name: safeValue(meal.strMeal),
    category: safeValue(meal.strCategory) || 'Sin categoría',
    area: safeValue(meal.strArea) || 'Sin origen',
    imageUrl: safeValue(meal.strMealThumb),
  };
}

export function mapMealToDetail(meal: MealApiItem): MealDetail {
  return {
    ...mapMealToSummary(meal),
    instructions: safeValue(meal.strInstructions) || 'Sin instrucciones disponibles.',
    youtubeUrl: safeValue(meal.strYoutube),
    sourceUrl: safeValue(meal.strSource),
    tags: safeValue(meal.strTags)
      ? safeValue(meal.strTags).split(',').map(tag => tag.trim())
      : [],
    ingredients: extractIngredients(meal),
  };
}

function extractIngredients(meal: MealApiItem): MealIngredient[] {
  const ingredients: MealIngredient[] = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredientKey = `strIngredient${index}` as keyof MealApiItem;
    const measureKey = `strMeasure${index}` as keyof MealApiItem;

    const ingredient = safeValue(meal[ingredientKey] as string | null);
    const measure = safeValue(meal[measureKey] as string | null);

    if (ingredient) {
      ingredients.push({
        ingredient,
        measure,
      });
    }
  }

  return ingredients;
}