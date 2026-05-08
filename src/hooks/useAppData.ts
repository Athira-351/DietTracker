'use client';

import { useEffect, useState, useCallback } from 'react';
import { AppData, UserProfile, DailyData, Meal, Workout, Reminder } from '@/types';
import {
  getOrCreateAppData,
  saveAppData,
  saveToLocalStorage,
  loadAppData,
  loadFromLocalStorage,
} from '@/lib/storage';
import { formatDate, calculateMealTotals } from '@/lib/calculations';

export const useAppData = () => {
  const [appData, setAppData] = useState<AppData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize data on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        const data = await getOrCreateAppData();
        setAppData(data);
      } catch (err) {
        console.error('Failed to initialize app data:', err);
        setError('Failed to load data');
        // Try fallback
        const fallback = loadFromLocalStorage();
        if (fallback) {
          setAppData(fallback);
        }
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();
  }, []);

  // Save app data
  const saveData = useCallback(async (data: AppData) => {
    try {
      setAppData(data);
      await saveAppData(data);
      saveToLocalStorage(data);
    } catch (err) {
      console.error('Failed to save data:', err);
      setError('Failed to save data');
    }
  }, []);

  // Update user profile
  const updateUserProfile = useCallback(
    async (profile: UserProfile) => {
      if (!appData) return;
      const updated = { ...appData, user: profile };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Add meal
  const addMeal = useCallback(
    async (meal: Meal) => {
      if (!appData) return;
      const date = new Date(meal.timestamp).toISOString().split('T')[0];
      const dailyData = appData.dietHistory[date] || getEmptyDailyData(date);
      dailyData.meals.push(meal);
      dailyData.totals = calculateMealTotals(dailyData.meals);

      const updated = {
        ...appData,
        dietHistory: {
          ...appData.dietHistory,
          [date]: dailyData,
        },
      };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Update meal
  const updateMeal = useCallback(
    async (mealId: string, updatedMeal: Meal) => {
      if (!appData) return;
      const date = new Date(updatedMeal.timestamp).toISOString().split('T')[0];
      const dailyData = appData.dietHistory[date];
      if (!dailyData) return;

      const mealIndex = dailyData.meals.findIndex((m) => m.id === mealId);
      if (mealIndex === -1) return;

      dailyData.meals[mealIndex] = updatedMeal;
      dailyData.totals = calculateMealTotals(dailyData.meals);

      const updated = {
        ...appData,
        dietHistory: {
          ...appData.dietHistory,
          [date]: dailyData,
        },
      };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Delete meal
  const deleteMeal = useCallback(
    async (mealId: string, date: string) => {
      if (!appData) return;
      const dailyData = appData.dietHistory[date];
      if (!dailyData) return;

      dailyData.meals = dailyData.meals.filter((m) => m.id !== mealId);
      dailyData.totals = calculateMealTotals(dailyData.meals);

      const updated = {
        ...appData,
        dietHistory: {
          ...appData.dietHistory,
          [date]: dailyData,
        },
      };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Add workout
  const addWorkout = useCallback(
    async (workout: Workout) => {
      if (!appData) return;
      const date = new Date(workout.timestamp).toISOString().split('T')[0];
      const dailyData = appData.dietHistory[date] || getEmptyDailyData(date);
      dailyData.workouts.push(workout);
      dailyData.totals.caloriesBurned += workout.caloriesBurned;

      const updated = {
        ...appData,
        dietHistory: {
          ...appData.dietHistory,
          [date]: dailyData,
        },
      };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Delete workout
  const deleteWorkout = useCallback(
    async (workoutId: string, date: string) => {
      if (!appData) return;
      const dailyData = appData.dietHistory[date];
      if (!dailyData) return;

      const workout = dailyData.workouts.find((w) => w.id === workoutId);
      if (workout) {
        dailyData.totals.caloriesBurned -= workout.caloriesBurned;
      }

      dailyData.workouts = dailyData.workouts.filter((w) => w.id !== workoutId);

      const updated = {
        ...appData,
        dietHistory: {
          ...appData.dietHistory,
          [date]: dailyData,
        },
      };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Update reminders
  const updateReminders = useCallback(
    async (reminders: Reminder[]) => {
      if (!appData) return;
      const updated = { ...appData, reminders };
      await saveData(updated);
    },
    [appData, saveData]
  );

  // Get daily data
  const getDailyData = useCallback(
    (date: string): DailyData | null => {
      if (!appData) return null;
      return appData.dietHistory[date] || null;
    },
    [appData]
  );

  return {
    appData,
    isLoading,
    error,
    saveData,
    updateUserProfile,
    addMeal,
    updateMeal,
    deleteMeal,
    addWorkout,
    deleteWorkout,
    updateReminders,
    getDailyData,
  };
};

// Helper function to create empty daily data
export const getEmptyDailyData = (date: string): DailyData => ({
  date,
  meals: [],
  workouts: [],
  reminders: [],
  totals: {
    caloriesConsumed: 0,
    caloriesBurned: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
  },
});
