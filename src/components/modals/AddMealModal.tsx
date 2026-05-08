'use client';

import { useState, useCallback } from 'react';
import { Meal, FoodItem } from '@/types';
import { Button, Input, FormGroup, Alert, Card } from '@/components/ui';
import { Trash2, Plus } from 'lucide-react';

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const AddMealModal = ({
  isOpen,
  onClose,
  onMealCreate,
  defaultDate = new Date(),
}: {
  isOpen: boolean;
  onClose: () => void;
  onMealCreate: (meal: Meal) => void;
  defaultDate?: Date;
}) => {
  const [mealName, setMealName] = useState('');
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [currentFood, setCurrentFood] = useState({
    name: '',
    quantity: 1,
    unit: 'g',
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    fiber: 0,
  });
  const [error, setError] = useState<string | null>(null);

  const handleAddFood = useCallback(() => {
    setError(null);

    if (!currentFood.name.trim()) {
      setError('Food name is required');
      return;
    }

    if (currentFood.calories <= 0) {
      setError('Calories must be greater than 0');
      return;
    }

    const food: FoodItem = {
      id: uuidv4(),
      name: currentFood.name,
      quantity: currentFood.quantity,
      unit: currentFood.unit,
      calories: currentFood.calories,
      protein: currentFood.protein,
      carbs: currentFood.carbs,
      fats: currentFood.fats,
      fiber: currentFood.fiber,
    };

    setFoods([...foods, food]);
    setCurrentFood({
      name: '',
      quantity: 1,
      unit: 'g',
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
    });
  }, [foods]);

  const handleRemoveFood = (id: string) => {
    setFoods(foods.filter((f) => f.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!mealName.trim()) {
      setError('Meal name is required');
      return;
    }

    if (foods.length === 0) {
      setError('Add at least one food item');
      return;
    }

    const totals = foods.reduce(
      (acc, food) => ({
        calories: acc.calories + food.calories,
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fats: acc.fats + food.fats,
        fiber: acc.fiber + (food.fiber || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 }
    );

    const meal: Meal = {
      id: uuidv4(),
      name: mealName,
      foods,
      timestamp: defaultDate.toISOString(),
      totals,
    };

    onMealCreate(meal);
    setMealName('');
    setFoods([]);
    setCurrentFood({
      name: '',
      quantity: 1,
      unit: 'g',
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
    });
    onClose();
  };

  if (!isOpen) return null;

  const totalCalories = foods.reduce((sum, f) => sum + f.calories, 0);
  const totalProtein = foods.reduce((sum, f) => sum + f.protein, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl mx-4 p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Meal</h2>

        {error && <Alert type="error" title="Error" message={error} onClose={() => setError(null)} />}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Meal Name */}
          <FormGroup label="Meal Name (e.g., Breakfast, Pre-workout) *">
            <Input
              type="text"
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              placeholder="Enter meal name"
            />
          </FormGroup>

          {/* Current Food Input */}
          <Card className="p-4 bg-gray-50">
            <h3 className="font-semibold text-gray-900 mb-4">Add Food Item</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormGroup label="Food Name *">
                  <Input
                    type="text"
                    value={currentFood.name}
                    onChange={(e) => setCurrentFood({ ...currentFood, name: e.target.value })}
                    placeholder="e.g., Banana, Chicken Breast"
                  />
                </FormGroup>

                <div className="grid grid-cols-2 gap-2">
                  <FormGroup label="Quantity">
                    <Input
                      type="number"
                      value={currentFood.quantity}
                      onChange={(e) =>
                        setCurrentFood({ ...currentFood, quantity: Number(e.target.value) })
                      }
                      min="0.1"
                      step="0.1"
                    />
                  </FormGroup>
                  <FormGroup label="Unit">
                    <select
                      value={currentFood.unit}
                      onChange={(e) => setCurrentFood({ ...currentFood, unit: e.target.value })}
                      className="w-full px-3 py-2 rounded border-2 border-gray-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 bg-white"
                    >
                      <option value="g">Grams</option>
                      <option value="ml">ML</option>
                      <option value="piece">Piece(s)</option>
                      <option value="cup">Cup(s)</option>
                      <option value="tbsp">Tbsp</option>
                      <option value="tsp">Tsp</option>
                    </select>
                  </FormGroup>
                </div>
              </div>

              {/* Nutrition Facts */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <FormGroup label="Calories *">
                  <Input
                    type="number"
                    value={currentFood.calories}
                    onChange={(e) =>
                      setCurrentFood({ ...currentFood, calories: Number(e.target.value) })
                    }
                    placeholder="0"
                    min="0"
                  />
                </FormGroup>
                <FormGroup label="Protein (g)">
                  <Input
                    type="number"
                    value={currentFood.protein}
                    onChange={(e) =>
                      setCurrentFood({ ...currentFood, protein: Number(e.target.value) })
                    }
                    placeholder="0"
                    min="0"
                    step="0.1"
                  />
                </FormGroup>
                <FormGroup label="Carbs (g)">
                  <Input
                    type="number"
                    value={currentFood.carbs}
                    onChange={(e) =>
                      setCurrentFood({ ...currentFood, carbs: Number(e.target.value) })
                    }
                    placeholder="0"
                    min="0"
                    step="0.1"
                  />
                </FormGroup>
                <FormGroup label="Fats (g)">
                  <Input
                    type="number"
                    value={currentFood.fats}
                    onChange={(e) =>
                      setCurrentFood({ ...currentFood, fats: Number(e.target.value) })
                    }
                    placeholder="0"
                    min="0"
                    step="0.1"
                  />
                </FormGroup>
                <FormGroup label="Fiber (g)">
                  <Input
                    type="number"
                    value={currentFood.fiber}
                    onChange={(e) =>
                      setCurrentFood({ ...currentFood, fiber: Number(e.target.value) })
                    }
                    placeholder="0"
                    min="0"
                    step="0.1"
                  />
                </FormGroup>
              </div>

              <Button
                type="button"
                onClick={handleAddFood}
                variant="secondary"
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Food Item
              </Button>
            </div>
          </Card>

          {/* Added Foods List */}
          {foods.length > 0 && (
            <Card className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Foods Added ({foods.length})</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {foods.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        {food.quantity} {food.unit} {food.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {food.calories} cal • P: {food.protein}g • C: {food.carbs}g • F: {food.fats}
                        g
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFood(food.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Meal Totals */}
              <div className="bg-violet-50 border border-violet-200 rounded-lg p-3 mt-4">
                <p className="text-sm text-gray-600">Meal Total</p>
                <p className="text-lg font-bold text-violet-600">{totalCalories} cal</p>
                <p className="text-xs text-gray-600 mt-1">
                  Protein: {totalProtein}g | Carbs: {foods.reduce((s, f) => s + f.carbs, 0)}g |
                  Fats: {foods.reduce((s, f) => s + f.fats, 0)}g
                </p>
              </div>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-6">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Save Meal
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
