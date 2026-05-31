import {useEffect, useMemo, useState} from 'react';

import {searchMealsByName} from '../api';
import {ApiState, MealSummary} from '../types';

interface UseMealsReturn extends ApiState<MealSummary[]> {
  searchText: string;
  filteredMeals: MealSummary[];
  setSearchText: (text: string) => void;
  reloadMeals: () => Promise<void>;
}

export function useMeals(): UseMealsReturn {
  const [state, setState] = useState<ApiState<MealSummary[]>>({
    data: [],
    loading: true,
    error: null,
  });

  const [searchText, setSearchText] = useState('');

  const loadMeals = async (): Promise<void> => {
    try {
      setState(currentState => ({
        ...currentState,
        loading: true,
        error: null,
      }));

      const meals = await searchMealsByName('');

      setState({
        data: meals,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState({
        data: [],
        loading: false,
        error:
          error instanceof Error
            ? error.message
            : 'No se pudieron cargar las recetas.',
      });
    }
  };

  useEffect(() => {
    loadMeals();
  }, []);

  const filteredMeals = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    if (!normalizedSearch) {
      return state.data;
    }

    return state.data.filter(meal =>
      meal.name.toLowerCase().includes(normalizedSearch),
    );
  }, [searchText, state.data]);

  return {
    ...state,
    searchText,
    filteredMeals,
    setSearchText,
    reloadMeals: loadMeals,
  };
}