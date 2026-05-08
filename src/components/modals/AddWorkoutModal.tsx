'use client';

import { useState } from 'react';
import { Workout } from '@/types';
import { Button, Input, FormGroup, Alert } from '@/components/ui';

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

const COMMON_WORKOUTS = [
  'Chest Workout',
  'Back Workout',
  'Leg Workout',
  'Cardio',
  'Running',
  'Cycling',
  'Swimming',
  'Yoga',
  'Pilates',
  'Weight Training',
  'Crossfit',
  'Stretching',
  'Push Day',
  'Pull Day',
  'Leg Day',
  'Upper Body',
  'Lower Body',
];

export const AddWorkoutModal = ({
  isOpen,
  onClose,
  onWorkoutCreate,
  defaultDate = new Date(),
}: {
  isOpen: boolean;
  onClose: () => void;
  onWorkoutCreate: (workout: Workout) => void;
  defaultDate?: Date;
}) => {
  const [formData, setFormData] = useState({
    name: '',
    duration: 30,
    caloriesBurned: 200,
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('Workout name is required');
      return;
    }

    if (formData.duration <= 0) {
      setError('Duration must be greater than 0');
      return;
    }

    if (formData.caloriesBurned < 0) {
      setError('Calories burned cannot be negative');
      return;
    }

    const workout: Workout = {
      id: uuidv4(),
      name: formData.name,
      duration: formData.duration,
      caloriesBurned: formData.caloriesBurned,
      notes: formData.notes || undefined,
      completed: true,
      timestamp: defaultDate.toISOString(),
    };

    onWorkoutCreate(workout);
    setFormData({
      name: '',
      duration: 30,
      caloriesBurned: 200,
      notes: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Workout</h2>

        {error && <Alert type="error" title="Error" message={error} onClose={() => setError(null)} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormGroup label="Workout Name *">
            <div className="space-y-2">
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Chest Workout"
              />
              <div className="flex flex-wrap gap-2">
                {COMMON_WORKOUTS.slice(0, 6).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setFormData({ ...formData, name: w })}
                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </FormGroup>

          <FormGroup label="Duration (minutes) *">
            <Input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
              min="1"
              max="600"
            />
          </FormGroup>

          <FormGroup label="Calories Burned *">
            <Input
              type="number"
              value={formData.caloriesBurned}
              onChange={(e) => setFormData({ ...formData, caloriesBurned: Number(e.target.value) })}
              min="0"
            />
          </FormGroup>

          <FormGroup label="Notes">
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add any notes about your workout"
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-300 bg-white text-gray-900 transition-colors duration-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 text-base"
              rows={3}
            />
          </FormGroup>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add Workout
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
