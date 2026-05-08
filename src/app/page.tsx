'use client';

import { useEffect, useState } from 'react';
import { UserProfile, Meal, Workout } from '@/types';
import { useAppData, getEmptyDailyData } from '@/hooks/useAppData';
import { formatDate } from '@/lib/calculations';

import {
  ProfileSetupModal,
  AddMealModal,
  AddWorkoutModal,
} from '@/components/modals';
import {
  Dashboard,
  MealsTracker,
  WorkoutsTracker,
  Calendar,
} from '@/components/sections';
import { Button, Spinner, Alert } from '@/components/ui';
import {
  Home,
  UtensilsCrossed,
  Dumbbell,
  Calendar as CalendarIcon,
  Settings,
  Menu,
  X,
} from 'lucide-react';

type AppView = 'dashboard' | 'meals' | 'workouts' | 'calendar';

export default function AppPage() {
  const {
    appData,
    isLoading,
    updateUserProfile,
    addMeal,
    deleteMeal,
    addWorkout,
    deleteWorkout,
    getDailyData,
  } = useAppData();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showAddMealModal, setShowAddMealModal] = useState(false);
  const [showAddWorkoutModal, setShowAddWorkoutModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Show profile modal on first launch
  useEffect(() => {
    if (!isLoading && appData && !appData.user) {
      setShowProfileModal(true);
    }
  }, [isLoading, appData]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center 
       
       from-violet-50 to-white">
        <div className="text-center space-y-4">
          <Spinner />
          <p className="text-gray-600">Loading your fitness data...</p>
        </div>
      </div>
    );
  }

  if (!appData) {
    return (
      <div className="min-h-screen flex items-center justify-center   from-violet-50 to-white p-4">
        <Alert type="error" title="Error" message="Failed to load app data. Please refresh the page." />
      </div>
    );
  }

  const todayDateStr = formatDate(currentDate);
  const todayData = getDailyData(todayDateStr) || getEmptyDailyData(todayDateStr);
  const hasDataDates = new Set(Object.keys(appData.dietHistory));

  const handleAddMeal = async (meal: Meal) => {
    await addMeal(meal);
    setShowAddMealModal(false);
  };

  const handleDeleteMeal = async (mealId: string) => {
    await deleteMeal(mealId, todayDateStr);
  };

  const handleAddWorkout = async (workout: Workout) => {
    await addWorkout(workout);
    setShowAddWorkoutModal(false);
  };

  const handleDeleteWorkout = async (workoutId: string) => {
    await deleteWorkout(workoutId, todayDateStr);
  };

  const handleProfileCreate = async (profile: UserProfile) => {
    await updateUserProfile(profile);
    setShowProfileModal(false);
  };

  // Render view based on activeView
  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <Dashboard userProfile={appData.user} todayData={todayData} />
        );
      case 'meals':
        return (
          <MealsTracker
            todayData={todayData}
            onAddMeal={() => setShowAddMealModal(true)}
            onDeleteMeal={handleDeleteMeal}
          />
        );
      case 'workouts':
        return (
          <WorkoutsTracker
            todayData={todayData}
            onAddWorkout={() => setShowAddWorkoutModal(true)}
            onDeleteWorkout={handleDeleteWorkout}
          />
        );
      case 'calendar':
        return (
          <Calendar
            selectedDate={currentDate}
            onSelectDate={setCurrentDate}
            hasDataDates={hasDataDates}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Modals */}
      <ProfileSetupModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        onProfileCreate={handleProfileCreate}
        existingProfile={appData.user}
      />

      <AddMealModal
        isOpen={showAddMealModal}
        onClose={() => setShowAddMealModal(false)}
        onMealCreate={handleAddMeal}
        defaultDate={currentDate}
      />

      <AddWorkoutModal
        isOpen={showAddWorkoutModal}
        onClose={() => setShowAddWorkoutModal(false)}
        onWorkoutCreate={handleAddWorkout}
        defaultDate={currentDate}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 from-violet-600 to-violet-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">DF</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Diet & Fitness</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {appData.user && (
                <div className="text-sm">
                  <p className="text-gray-600">Welcome back,</p>
                  <p className="font-semibold text-gray-900">{appData.user.name}</p>
                </div>
              )}
              <button
                onClick={() => setShowProfileModal(true)}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
        {/* Sidebar Navigation */}
        <aside
          className={`
            fixed md:relative w-64 bg-white border-r border-gray-200 transform transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            z-30 md:z-auto min-h-[calc(100vh-4rem)] overflow-y-auto
          `}
        >
          <nav className="p-6 space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Home },
              { id: 'meals', label: 'Meals', icon: UtensilsCrossed },
              { id: 'workouts', label: 'Workouts', icon: Dumbbell },
              { id: 'calendar', label: 'History', icon: CalendarIcon },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id as AppView);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${
                      activeView === item.id
                        ? 'bg-violet-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto p-4 md:p-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 capitalize">
                  {activeView === 'dashboard' && 'Dashboard'}
                  {activeView === 'meals' && 'Meal Tracking'}
                  {activeView === 'workouts' && 'Workout Logger'}
                  {activeView === 'calendar' && 'History & Analytics'}
                </h2>
                {currentDate.toLocaleDateString() !== new Date().toLocaleDateString() && (
                  <p className="text-gray-600 mt-1">
                    Viewing: {currentDate.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
              </div>

              {/* Quick Actions */}
              {activeView !== 'calendar' && (
                <div className="flex gap-2">
                  {(activeView === 'meals' || activeView === 'dashboard') && (
                    <Button
                      onClick={() => setShowAddMealModal(true)}
                      size="sm"
                    >
                      + Meal
                    </Button>
                  )}
                  {(activeView === 'workouts' || activeView === 'dashboard') && (
                    <Button
                      onClick={() => setShowAddWorkoutModal(true)}
                      variant="secondary"
                      size="sm"
                    >
                      + Workout
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* Content */}
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
