'use client';

import { useState } from 'react';
import { DailyData, Meal } from '@/types';
import { Card, Badge, Button } from '@/components/ui';
import { Trash2, Edit2, ChevronDown, ChevronUp } from 'lucide-react';

interface MealsTrackerProps {
  todayData: DailyData | null;
  onAddMeal: () => void;
  onDeleteMeal: (mealId: string) => void;
}

export const MealsTracker: React.FC<MealsTrackerProps> = ({
  todayData,
  onAddMeal,
  onDeleteMeal,
}) => {
  const [expandedMealId, setExpandedMealId] = useState<string | null>(null);

  if (!todayData) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No data available</p>
      </Card>
    );
  }

  const meals = todayData.meals;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Meals</h2>
        <Button onClick={onAddMeal}>+ Add Meal</Button>
      </div>

      {meals.length === 0 ? (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No meals logged yet</p>
          <Button onClick={onAddMeal} variant="secondary">
            Add Your First Meal
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {meals.map((meal) => (
            <Card
              key={meal.id}
              className="p-4 hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() =>
                  setExpandedMealId(expandedMealId === meal.id ? null : meal.id)
                }
                className="w-full text-left flex items-center justify-between"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{meal.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {meal.foods.length} item{meal.foods.length !== 1 ? 's' : ''} • {meal.totals.calories}{' '}
                    cal
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{meal.totals.calories} cal</Badge>
                  {expandedMealId === meal.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {expandedMealId === meal.id && (
                <div className="mt-4 border-t pt-4 space-y-3">
                  {/* Foods List */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-700">Foods:</p>
                    {meal.foods.map((food) => (
                      <div
                        key={food.id}
                        className="bg-gray-50 p-3 rounded-lg flex justify-between"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {food.quantity} {food.unit} {food.name}
                          </p>
                          <p className="text-xs text-gray-600">
                            P: {food.protein}g | C: {food.carbs}g | F: {food.fats}g
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-violet-600">{food.calories} cal</p>
                      </div>
                    ))}
                  </div>

                  {/* Meal Totals */}
                  <div className="bg-violet-50 p-3 rounded-lg grid grid-cols-4 gap-2 text-center">
                    <div>
                      <p className="text-xs text-gray-600">Calories</p>
                      <p className="font-bold text-violet-600">{meal.totals.calories}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Protein</p>
                      <p className="font-bold text-red-600">{meal.totals.protein}g</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Carbs</p>
                      <p className="font-bold text-yellow-600">{meal.totals.carbs}g</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Fats</p>
                      <p className="font-bold text-blue-600">{meal.totals.fats}g</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteMeal(meal.id)}
                      className="flex-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Summary */}
      {meals.length > 0 && (
        <Card className="p-4 bg-gradient-to-r from-violet-50 to-white border-2 border-violet-200">
          <p className="text-sm text-gray-600 mb-2">Total for today</p>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-gray-600">Calories</p>
              <p className="text-lg font-bold text-violet-600">{todayData.totals.caloriesConsumed}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Protein</p>
              <p className="text-lg font-bold text-red-600">{todayData.totals.protein.toFixed(0)}g</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Carbs</p>
              <p className="text-lg font-bold text-yellow-600">{todayData.totals.carbs.toFixed(0)}g</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Fats</p>
              <p className="text-lg font-bold text-blue-600">{todayData.totals.fats.toFixed(0)}g</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
