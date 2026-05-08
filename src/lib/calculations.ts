import { UserProfile, NutritionStats, Meal, DailyData } from '@/types';

// Calculate BMI
export const calculateBMI = (height: number, weight: number): number => {
  const heightInMeters = height / 100;
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
};

// Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor equation
export const calculateBMR = (
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female' | 'other'
): number => {
  let bmr: number;

  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else if (gender === 'female') {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  } else {
    bmr = (10 * weight + 6.25 * height - 5 * age + 5 + 10 * weight + 6.25 * height - 5 * age - 161) / 2;
  }

  return Math.round(bmr);
};

// Calculate TDEE (Total Daily Energy Expenditure)
const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  extremely_active: 1.9,
};

export const calculateTDEE = (bmr: number, activityLevel: string = 'moderately_active'): number => {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel as keyof typeof ACTIVITY_MULTIPLIERS] || 1.55;
  return Math.round(bmr * multiplier);
};

// Calculate nutrition targets based on goal
export const calculateNutritionTargets = (
  weight: number,
  tdee: number,
  goal: 'weight_loss' | 'maintenance' | 'muscle_gain'
): {
  dailyCalorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatsTarget: number;
} => {
  let calorieAdjustment = 0;
  let proteinMultiplier = 2; // per kg
  let carbsPercentage = 45;
  let fatsPercentage = 30;

  switch (goal) {
    case 'weight_loss':
      calorieAdjustment = -500; // 500 calorie deficit
      proteinMultiplier = 2.2; // Higher protein to preserve muscle
      carbsPercentage = 40;
      fatsPercentage = 30;
      break;
    case 'muscle_gain':
      calorieAdjustment = 300; // 300 calorie surplus
      proteinMultiplier = 2.5; // High protein for muscle building
      carbsPercentage = 45;
      fatsPercentage = 25;
      break;
    case 'maintenance':
      calorieAdjustment = 0;
      proteinMultiplier = 1.8;
      carbsPercentage = 45;
      fatsPercentage = 30;
      break;
  }

  const dailyCalorieTarget = Math.max(1200, tdee + calorieAdjustment);
  const proteinTarget = Math.round(weight * proteinMultiplier);
  const fatsTarget = Math.round((dailyCalorieTarget * (fatsPercentage / 100)) / 9);
  const carbsTarget = Math.round((dailyCalorieTarget * (carbsPercentage / 100)) / 4);

  return {
    dailyCalorieTarget,
    proteinTarget,
    carbsTarget,
    fatsTarget,
  };
};

// Calculate nutrition stats for a day
export const calculateNutritionStats = (
  dailyData: DailyData | null,
  userProfile: UserProfile | null
): NutritionStats => {
  const consumed = {
    calories: dailyData?.totals.caloriesConsumed ?? 0,
    protein: dailyData?.totals.protein ?? 0,
    carbs: dailyData?.totals.carbs ?? 0,
    fats: dailyData?.totals.fats ?? 0,
    fiber: dailyData?.totals.fiber ?? 0,
  };

  const target = {
    calories: userProfile?.dailyCalorieTarget ?? 2000,
    protein: userProfile?.proteinTarget ?? 150,
    carbs: userProfile?.carbsTarget ?? 250,
    fats: userProfile?.fatsTarget ?? 65,
  };

  const remaining = {
    calories: Math.max(0, target.calories - consumed.calories),
    protein: Math.max(0, target.protein - consumed.protein),
    carbs: Math.max(0, target.carbs - consumed.carbs),
    fats: Math.max(0, target.fats - consumed.fats),
  };

  const percentage = {
    calories: Math.min(100, Math.round((consumed.calories / target.calories) * 100)),
    protein: Math.min(100, Math.round((consumed.protein / target.protein) * 100)),
    carbs: Math.min(100, Math.round((consumed.carbs / target.carbs) * 100)),
    fats: Math.min(100, Math.round((consumed.fats / target.fats) * 100)),
  };

  return {
    consumed,
    target,
    remaining,
    percentage,
  };
};

// Calculate total nutrition from meals
export const calculateMealTotals = (meals: Meal[]): DailyData['totals'] => {
  return meals.reduce(
    (acc, meal) => ({
      caloriesConsumed: acc.caloriesConsumed + meal.totals.calories,
      caloriesBurned: acc.caloriesBurned,
      protein: acc.protein + meal.totals.protein,
      carbs: acc.carbs + meal.totals.carbs,
      fats: acc.fats + meal.totals.fats,
      fiber: acc.fiber + (meal.totals.fiber ?? 0),
    }),
    {
      caloriesConsumed: 0,
      caloriesBurned: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
    }
  );
};

// Format date to YYYY-MM-DD
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Format time to HH:MM
export const formatTime = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Get date from string
export const getDateFromString = (dateString: string): Date => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

// Get macro split percentages
export const getMacroSplitPercentages = (protein: number, carbs: number, fats: number): {
  proteinPercent: number;
  carbsPercent: number;
  fatsPercent: number;
} => {
  const totalCalories = protein * 4 + carbs * 4 + fats * 9;

  if (totalCalories === 0) {
    return {
      proteinPercent: 0,
      carbsPercent: 0,
      fatsPercent: 0,
    };
  }

  return {
    proteinPercent: Math.round((protein * 4 / totalCalories) * 100),
    carbsPercent: Math.round((carbs * 4 / totalCalories) * 100),
    fatsPercent: Math.round((fats * 9 / totalCalories) * 100),
  };
};
