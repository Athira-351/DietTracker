'use client';

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { NutritionStats } from '@/types';

// Macro Pie Chart
export const MacroPieChart = ({ consumed, target }: { consumed: any; target: any }) => {
  const data = [
    {
      name: 'Protein',
      value: Math.min(consumed.protein, target.protein),
      fill: '#ef4444',
    },
    {
      name: 'Carbs',
      value: Math.min(consumed.carbs, target.carbs),
      fill: '#f59e0b',
    },
    {
      name: 'Fats',
      value: Math.min(consumed.fats, target.fats),
      fill: '#3b82f6',
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => [`${value}g`, 'Amount']}
          contentStyle={{
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

// Nutrition Progress Chart
export const NutritionProgressChart = ({ stats }: { stats: NutritionStats }) => {
  const data = [
    {
      name: 'Protein',
      target: stats.target.protein,
      consumed: stats.consumed.protein,
      fill: '#ef4444',
    },
    {
      name: 'Carbs',
      target: stats.target.carbs,
      consumed: stats.consumed.carbs,
      fill: '#f59e0b',
    },
    {
      name: 'Fats',
      target: stats.target.fats,
      consumed: stats.consumed.fats,
      fill: '#3b82f6',
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="target" fill="#d1d5db" name="Target (g)" />
        <Bar dataKey="consumed" name="Consumed (g)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Calorie Trend Chart
export const CalorieTrendChart = ({
  data,
}: {
  data: {
    date: string;
    consumed: number;
    target: number;
    burned: number;
  }[];
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="consumed"
          stroke="#8b5cf6"
          name="Consumed"
          strokeWidth={2}
        />
        <Line type="monotone" dataKey="target" stroke="#d1d5db" name="Target" strokeWidth={2} />
        <Line
          type="monotone"
          dataKey="burned"
          stroke="#10b981"
          name="Burned"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Radar Chart for Nutrients
export const NutrientRadarChart = ({ stats }: { stats: NutritionStats }) => {
  const data = [
    {
      name: 'Protein',
      current: Math.min(100, stats.percentage.protein),
      fullMark: 100,
    },
    {
      name: 'Carbs',
      current: Math.min(100, stats.percentage.carbs),
      fullMark: 100,
    },
    {
      name: 'Fats',
      current: Math.min(100, stats.percentage.fats),
      fullMark: 100,
    },
    {
      name: 'Calories',
      current: Math.min(100, stats.percentage.calories),
      fullMark: 100,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="name" />
        <PolarRadiusAxis />
        <Radar name="Daily Progress (%)" dataKey="current" stroke="#8b5cf6" fill="#8b5cf6" />
      </RadarChart>
    </ResponsiveContainer>
  );
};

// Weekly Stats Chart
export const WeeklyStatsChart = ({
  data,
}: {
  data: {
    day: string;
    calories: number;
    protein: number;
  }[];
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis yAxisId="left" />
        <YAxis yAxisId="right" orientation="right" />
        <Tooltip />
        <Legend />
        <Bar yAxisId="left" dataKey="calories" fill="#8b5cf6" name="Calories" />
        <Bar yAxisId="right" dataKey="protein" fill="#ef4444" name="Protein (g)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

// Simple Progress Ring
export const ProgressRing = ({
  percentage,
  label,
  radius = 60,
  strokeWidth = 8,
}: {
  percentage: number;
  label: string;
  radius?: number;
  strokeWidth?: number;
}) => {
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const normalizedRadius = radius + strokeWidth / 2;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg height={normalizedRadius * 2} width={normalizedRadius * 2}>
        <circle
          stroke="#e5e7eb"
          fill="none"
          strokeWidth={strokeWidth}
          r={radius}
          cx={normalizedRadius}
          cy={normalizedRadius}
        />
        <circle
          stroke="#8b5cf6"
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference + ' ' + circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={normalizedRadius}
          cy={normalizedRadius}
          style={{
            transform: 'rotate(-90deg)',
            transformOrigin: `${normalizedRadius}px ${normalizedRadius}px`,
            transition: 'stroke-dashoffset 0.5s ease',
          }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-bold text-gray-900">{Math.round(percentage)}%</p>
        <p className="text-xs text-gray-600">{label}</p>
      </div>
    </div>
  );
};
