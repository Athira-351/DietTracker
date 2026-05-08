'use client';

import { DailyData, Workout } from '@/types';
import { Card, Badge, Button } from '@/components/ui';
import { Trash2, CheckCircle, Clock, Flame } from 'lucide-react';

interface WorkoutsTrackerProps {
  todayData: DailyData | null;
  onAddWorkout: () => void;
  onDeleteWorkout: (workoutId: string) => void;
}

export const WorkoutsTracker: React.FC<WorkoutsTrackerProps> = ({
  todayData,
  onAddWorkout,
  onDeleteWorkout,
}) => {
  if (!todayData) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No data available</p>
      </Card>
    );
  }

  const workouts = todayData.workouts;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Workouts</h2>
        <Button onClick={onAddWorkout}>+ Add Workout</Button>
      </div>

      {workouts.length === 0 ? (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No workouts logged yet</p>
          <Button onClick={onAddWorkout} variant="secondary">
            Add Your First Workout
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {workouts.map((workout) => (
            <Card
              key={workout.id}
              className="p-4 hover:shadow-lg transition-shadow flex items-start justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900">{workout.name}</h3>
                  {workout.completed && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{workout.duration} mins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{workout.caloriesBurned} cal burned</span>
                  </div>
                </div>

                {workout.notes && (
                  <p className="text-sm text-gray-600 mt-2 italic">"{workout.notes}"</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="success">{workout.caloriesBurned} cal</Badge>
                <button
                  onClick={() => onDeleteWorkout(workout.id)}
                  className="text-red-500 hover:text-red-700 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Summary */}
      {workouts.length > 0 && (
        <Card className="p-4 bg-gradient-to-r from-green-50 to-white border-2 border-green-200">
          <p className="text-sm text-gray-600 mb-2">Today's Workout Summary</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-600">Total Workouts</p>
              <p className="text-lg font-bold text-gray-900">{workouts.length}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Total Duration</p>
              <p className="text-lg font-bold text-gray-900">
                {workouts.reduce((sum, w) => sum + w.duration, 0)} min
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Calories Burned</p>
              <p className="text-lg font-bold text-green-600">
                {todayData.totals.caloriesBurned}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
