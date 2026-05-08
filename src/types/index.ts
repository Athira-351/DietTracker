// User Profile Types
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  goal: 'weight_loss' | 'maintenance' | 'muscle_gain';
  dailyCalorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatsTarget: number;
  bmi?: number;
  createdAt: string;
  updatedAt: string;
}

// Food Item Types
export interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: string; // grams, ml, pieces, etc.
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber?: number;
}

// Meal Types
export interface Meal {
  id: string;
  name: string; // "Breakfast", "Pre-workout", "Custom meal", etc.
  foods: FoodItem[];
  timestamp: string; // ISO datetime
  totals: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
  };
}

// Workout Types
export interface Workout {
  id: string;
  name: string;
  duration: number; // in minutes
  caloriesBurned: number;
  notes?: string;
  completed: boolean;
  timestamp: string; // ISO datetime
}

// Daily Data Types
export interface DailyData {
  date: string; // YYYY-MM-DD
  meals: Meal[];
  workouts: Workout[];
  reminders: Reminder[];
  totals: {
    caloriesConsumed: number;
    caloriesBurned: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
  };
}

// Reminder Types
export interface Reminder {
  id: string;
  type: 'meal' | 'water' | 'workout';
  title: string;
  description?: string;
  time: string; // HH:MM format
  enabled: boolean;
  daysOfWeek?: number[]; // 0-6, 0 = Sunday
}

// App Data Types
export interface AppData {
  user: UserProfile | null;
  dietHistory: {
    [date: string]: DailyData;
  };
  reminders: Reminder[];
  waterIntake?: {
    [date: string]: number; // in ml
  };
}

// Nutrition Stats for UI
export interface NutritionStats {
  consumed: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
  };
  target: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  remaining: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  percentage: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
}
