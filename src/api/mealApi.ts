import {axiosClient} from './axiosClient';
import {MealsApiResponse, MealDetail, MealSummary} from '../types';
import {mapMealToDetail, mapMealToSummary} from '../utils/mealMapper';

export async function searchMealsByName(
  query: string,
): Promise<MealSummary[]> {
  const response = await axiosClient.get<MealsApiResponse>('search.php', {
    params: {
      s: query,
    },
  });

  const meals = response.data.meals ?? [];

  return meals.map(mapMealToSummary);
}

export async function getMealDetailById(
  mealId: string,
): Promise<MealDetail | null> {
  const response = await axiosClient.get<MealsApiResponse>('lookup.php', {
    params: {
      i: mealId,
    },
  });

  const meal = response.data.meals?.[0];

  if (!meal) {
    return null;
  }

  return mapMealToDetail(meal);
}