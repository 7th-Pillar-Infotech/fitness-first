'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    freeRecipeLimit: 6,
    mealPrepAccess: 'premium',
    workoutVideos: 'premium',
    grocerySharing: 'free',
    advancedFilters: 'premium',
    nutritionTracking: 'premium',
  });

  const toggleSetting = (key: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: prev[key as keyof typeof prev] === 'free' ? 'premium' : 'free',
    }));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-gray-900">Settings</h1>
        <p className="text-gray-600">Configure feature access and premium gating</p>
      </div>

      {/* Feature Gating */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-card p-6 mb-8"
      >
        <h2 className="font-display font-bold text-xl mb-6">Feature Gating</h2>

        <div className="space-y-4">
          {[
            {
              id: 'mealPrepAccess',
              label: 'Meal Prep Mode',
              description: 'Access to meal prep planning and batch cooking guides'
            },
            {
              id: 'workoutVideos',
              label: 'Workout Videos',
              description: 'Video demonstrations for exercises'
            },
            {
              id: 'grocerySharing',
              label: 'Grocery List Sharing',
              description: 'Share lists with external apps'
            },
            {
              id: 'advancedFilters',
              label: 'Advanced Recipe Filters',
              description: 'Filter by macros, prep time, ingredients'
            },
            {
              id: 'nutritionTracking',
              label: 'Nutrition Tracking',
              description: 'Daily macro tracking and insights'
            },
          ].map((feature) => (
            <div
              key={feature.id}
              className="flex items-center justify-between p-4 border border-gray-100 rounded-xl"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{feature.label}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </div>
              <button
                onClick={() => toggleSetting(feature.id)}
                className={`
                  px-4 py-2 rounded-lg font-semibold text-sm transition-colors
                  ${settings[feature.id as keyof typeof settings] === 'premium'
                    ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }
                `}
              >
                {settings[feature.id as keyof typeof settings] === 'premium' ? 'Premium' : 'Free'}
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recipe Vault Access */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-card p-6 mb-8"
      >
        <h2 className="font-display font-bold text-xl mb-6">Recipe Vault Access</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Free Recipe Limit
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Number of recipes visible before paywall appears
            </p>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="20"
                value={settings.freeRecipeLimit}
                onChange={(e) => setSettings((prev) => ({ ...prev, freeRecipeLimit: parseInt(e.target.value) }))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <span className="w-12 text-center font-semibold text-primary">
                {settings.freeRecipeLimit}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl">
              <span className="text-2xl">💡</span>
              <p className="text-sm text-amber-800">
                Users see {settings.freeRecipeLimit} free recipes before the premium paywall.
                Premium users get full access to 200+ recipes.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Demo Mode Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-6 text-white"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="font-display font-bold text-lg mb-1">Demo Mode Active</h3>
            <p className="text-white/80 text-sm">
              All settings changes are for demonstration purposes only.
              In production, these would be connected to your backend and affect
              real user access controls.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
