'use client';

import { useState } from 'react';
import { UserProfile } from '@/types';
import { Button, Input, Select, FormGroup, Alert } from '@/components/ui';
import {
  calculateBMI,
  calculateBMR,
  calculateTDEE,
  calculateNutritionTargets,
} from '@/lib/calculations';

// Simple UUID generator
const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const ProfileSetupModal = ({
  isOpen,
  onClose,
  onProfileCreate,
  existingProfile,
}: {
  isOpen: boolean;
  onClose: () => void;
  onProfileCreate: (profile: UserProfile) => void;
  existingProfile?: UserProfile | null;
}) => {
  const [formData, setFormData] = useState({
    name: existingProfile?.name ?? '',
    age: existingProfile?.age ?? 25,
    gender: existingProfile?.gender ?? 'male',
    height: existingProfile?.height ?? 175,
    weight: existingProfile?.weight ?? 75,
    goal: existingProfile?.goal ?? 'maintenance',
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }

    if (formData.age < 15 || formData.age > 120) {
      setError('Age must be between 15 and 120');
      return;
    }

    if (formData.height < 100 || formData.height > 250) {
      setError('Height must be between 100 and 250 cm');
      return;
    }

    if (formData.weight < 30 || formData.weight > 300) {
      setError('Weight must be between 30 and 300 kg');
      return;
    }

    // Calculate nutrition targets
    const bmi = calculateBMI(formData.height, formData.weight);
    const bmr = calculateBMR(formData.weight, formData.height, formData.age, formData.gender as any);
    const tdee = calculateTDEE(bmr, 'moderately_active');
    const targets = calculateNutritionTargets(formData.weight, tdee, formData.goal as any);

    const profile: UserProfile = {
      id: existingProfile?.id ?? uuidv4(),
      name: formData.name,
      age: formData.age,
      gender: formData.gender as any,
      height: formData.height,
      weight: formData.weight,
      goal: formData.goal as any,
      dailyCalorieTarget: targets.dailyCalorieTarget,
      proteinTarget: targets.proteinTarget,
      carbsTarget: targets.carbsTarget,
      fatsTarget: targets.fatsTarget,
      bmi,
      createdAt: existingProfile?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onProfileCreate(profile);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {existingProfile ? 'Update Profile' : 'Create Your Profile'}
        </h2>

        {error && <Alert type="error" title="Error" message={error} onClose={() => setError(null)} />}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormGroup label="Full Name *">
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
              />
            </FormGroup>

            <FormGroup label="Age *">
              <Input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                min="15"
                max="120"
              />
            </FormGroup>

            <FormGroup label="Gender *">
              <Select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' | 'other' })}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Select>
            </FormGroup>

            <FormGroup label="Fitness Goal *">
              <Select
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value as 'weight_loss' | 'maintenance' | 'muscle_gain' })}
              >
                <option value="weight_loss">Weight Loss</option>
                <option value="maintenance">Maintenance</option>
                <option value="muscle_gain">Muscle Gain</option>
              </Select>
            </FormGroup>
          </div>

          {/* Body Measurements */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Body Measurements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormGroup label="Height (cm) *">
                <Input
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
                  min="100"
                  max="250"
                />
              </FormGroup>

              <FormGroup label="Weight (kg) *">
                <Input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                  min="30"
                  max="300"
                  step="0.1"
                />
              </FormGroup>
            </div>
          </div>

          {/* Auto-calculated Info */}
          {formData.height && formData.weight && (
            <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Auto-Calculated Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">BMI</p>
                  <p className="text-lg font-bold text-violet-600">
                    {calculateBMI(formData.height, formData.weight)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Daily Calories</p>
                  <p className="text-lg font-bold text-violet-600">
                    {calculateNutritionTargets(
                      formData.weight,
                      calculateTDEE(
                        calculateBMR(
                          formData.weight,
                          formData.height,
                          formData.age,
                          formData.gender as any
                        ),
                        'moderately_active'
                      ),
                      formData.goal as any
                    ).dailyCalorieTarget}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-6">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {existingProfile ? 'Update Profile' : 'Create Profile'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
