'use client';

import React from 'react';
import clsx from 'clsx';

// Button Component
export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
  }
>(({ className, variant = 'primary', size = 'md', ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={clsx(
        'font-semibold rounded-lg transition-all duration-200 font-inter',
        // Variants
        variant === 'primary' && 'bg-violet-600 text-white hover:bg-violet-700 active:bg-violet-800',
        variant === 'secondary' && 'bg-violet-100 text-violet-700 hover:bg-violet-200 active:bg-violet-300',
        variant === 'outline' && 'border-2 border-violet-600 text-violet-600 hover:bg-violet-50 active:bg-violet-100',
        variant === 'ghost' && 'text-violet-600 hover:bg-violet-50 active:bg-violet-100',
        // Sizes
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2 text-base',
        size === 'lg' && 'px-6 py-3 text-lg',
        className
      )}
      {...props}
    />
  );
});

Button.displayName = 'Button';

// Input Component
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={clsx(
        'w-full px-4 py-2 rounded-lg border-2 border-gray-300 bg-white text-gray-900 transition-colors duration-200',
        'focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200',
        'placeholder-gray-400 text-base',
        className
      )}
      {...props}
    />
  );
});

Input.displayName = 'Input';

// Select Component
export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={clsx(
        'w-full px-4 py-2 rounded-lg border-2 border-gray-300 bg-white text-gray-900 transition-colors duration-200',
        'focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200',
        'text-base cursor-pointer',
        className
      )}
      {...props}
    />
  );
});

Select.displayName = 'Select';

// Card Component
export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={clsx(
        'bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden',
        className
      )}
      {...props}
    />
  );
});

Card.displayName = 'Card';

// Badge Component
export const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  }
>(({ className, variant = 'primary', ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold',
        variant === 'primary' && 'bg-violet-100 text-violet-700',
        variant === 'success' && 'bg-green-100 text-green-700',
        variant === 'warning' && 'bg-yellow-100 text-yellow-700',
        variant === 'danger' && 'bg-red-100 text-red-700',
        variant === 'info' && 'bg-blue-100 text-blue-700',
        className
      )}
      {...props}
    />
  );
});

Badge.displayName = 'Badge';

// Progress Bar Component
export const ProgressBar = ({
  value,
  max = 100,
  className,
  showLabel = true,
}: {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
}) => {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div className={clsx('w-full', className)}>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={clsx(
            'h-full transition-all duration-300',
            percentage <= 50 && 'bg-blue-500',
            percentage > 50 && percentage <= 80 && 'bg-yellow-500',
            percentage > 80 && 'bg-red-500'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && <p className="text-xs text-gray-600 mt-1">{Math.round(percentage)}%</p>}
    </div>
  );
};

// Modal Component
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <Card className="relative w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <div className="p-6">{children}</div>
      </Card>
    </div>
  );
};

// Alert Component
export const Alert = ({
  type = 'info',
  title,
  message,
  onClose,
}: {
  type?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  onClose?: () => void;
}) => {
  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
  };

  const textColors = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800',
  };

  const titleColors = {
    success: 'text-green-900',
    error: 'text-red-900',
    warning: 'text-yellow-900',
    info: 'text-blue-900',
  };

  return (
    <div className={clsx('p-4 rounded-lg border-2 flex items-start gap-3', bgColors[type])}>
      <div className="flex-1">
        <h3 className={clsx('font-bold text-sm', titleColors[type])}>{title}</h3>
        <p className={clsx('text-sm mt-1', textColors[type])}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={clsx('text-lg leading-none', textColors[type])}
        >
          ×
        </button>
      )}
    </div>
  );
};

// Loading Spinner
export const Spinner = () => (
  <div className="flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin" />
  </div>
);

// Tabs Component
export const Tabs = ({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: { label: string; value: string }[];
  activeTab: string;
  onTabChange: (value: string) => void;
}) => {
  return (
    <div className="border-b border-gray-200 mb-6">
      <div className="flex gap-0">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            className={clsx(
              'px-4 py-3 font-semibold border-b-2 transition-all duration-200',
              activeTab === tab.value
                ? 'border-violet-600 text-violet-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

// Form Label
export const Label = ({
  children,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) => {
  return (
    <label className="block text-sm font-semibold text-gray-700 mb-2" {...props}>
      {children}
    </label>
  );
};

// Form Group
export const FormGroup = ({
  label,
  error,
  children,
}: {
  label?: string;
  error?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="mb-4">
      {label && <Label>{label}</Label>}
      {children}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};
