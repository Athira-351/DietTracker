'use client';

import { useEffect, useState } from 'react';
import { UserProfile, DailyData } from '@/types';
import { Card, Badge, Tabs } from '@/components/ui';
import { calculateNutritionStats, formatDate } from '@/lib/calculations';
import { ProgressRing, MacroPieChart, NutritionProgressChart } from '@/components/charts';
import { TrendingUp, Heart, Flame } from 'lucide-react';

interface DashboardProps {
  userProfile: UserProfile | null;
  todayData: DailyData | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ userProfile, todayData }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'macros' | 'targets'>('overview');

  if (!userProfile) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">Please set up your profile first to see the dashboard</p>
      </Card>
    );
  }

  const stats = calculateNutritionStats(todayData, userProfile);

  const tabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Macro Split', value: 'macros' },
    { label: 'Daily Targets', value: 'targets' },
  ];

  return (
    <div className="space-y-6">
      {/* Header with User Greeting */}
      <div className="bg-gradient-to-r from-violet-600 to-violet-700 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold">Welcome, {userProfile.name}!</h1>
        <p className="text-violet-100 mt-2">{formatDate(new Date())}</p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center">
            <Flame className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Calories</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.consumed.calories} / {stats.target.calories}
            </p>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <Heart className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Protein</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.consumed.protein.toFixed(0)}g / {stats.target.protein}g
            </p>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Carbs</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.consumed.carbs.toFixed(0)}g / {stats.target.carbs}g
            </p>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Flame className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Fats</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.consumed.fats.toFixed(0)}g / {stats.target.fats}g
            </p>
          </div>
        </Card>
      </div>

      {/* Calories Remaining */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Daily Calorie Goal</h2>
          <Badge variant={stats.percentage.calories > 100 ? 'warning' : 'success'}>
            {stats.percentage.calories}%
          </Badge>
        </div>
        <div className="flex items-center gap-8">
          <div style={{ position: 'relative', width: 200, height: 200 }}>
            <ProgressRing percentage={stats.percentage.calories} label="Progress" />
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <p className="text-sm text-gray-600">Consumed</p>
              <p className="text-3xl font-bold text-violet-600">{stats.consumed.calories}</p>
              <p className="text-xs text-gray-500">calories</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Remaining</p>
              <p className="text-3xl font-bold text-green-600">{stats.remaining.calories}</p>
              <p className="text-xs text-gray-500">calories</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs for Different Views */}
      <Card className="p-6">
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={(v) => setActiveTab(v as any)} />

        {activeTab === 'overview' && <NutritionProgressChart stats={stats} />}

        {activeTab === 'macros' && (
          <div>
            <MacroPieChart consumed={stats.consumed} target={stats.target} />
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Protein</p>
                <p className="text-2xl font-bold text-red-600">
                  {((stats.consumed.protein * 4) / stats.consumed.calories * 100).toFixed(0)}%
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Carbs</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {((stats.consumed.carbs * 4) / stats.consumed.calories * 100).toFixed(0)}%
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Fats</p>
                <p className="text-2xl font-bold text-blue-600">
                  {((stats.consumed.fats * 9) / stats.consumed.calories * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'targets' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Daily Calorie Target</p>
                <p className="text-3xl font-bold text-violet-600 mt-1">
                  {userProfile.dailyCalorieTarget}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">BMI</p>
                <p className="text-3xl font-bold text-violet-600 mt-1">{userProfile.bmi}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Protein Target</p>
                <p className="text-3xl font-bold text-red-600 mt-1">{userProfile.proteinTarget}g</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Carbs Target</p>
                <p className="text-3xl font-bold text-yellow-600 mt-1">{userProfile.carbsTarget}g</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Fats Target</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{userProfile.fatsTarget}g</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Fitness Goal</p>
                <p className="text-xl font-bold text-violet-600 mt-1 capitalize">
                  {userProfile.goal.replace('_', ' ')}
                </p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
