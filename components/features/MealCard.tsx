'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Checkbox from '../ui/Checkbox';

interface Ingredient {
  item: string;
  amount: string;
}

interface MealCardProps {
  id: string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  calories: number;
  prepTime: number;
  image?: string;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  ingredients?: Ingredient[];
  instructions?: string[];
}

export default function MealCard({
  id,
  name,
  mealType,
  calories,
  prepTime,
  image,
  completed,
  onToggleComplete,
  ingredients = [],
  instructions = [],
}: MealCardProps) {
  const [expanded, setExpanded] = useState(false);

  const mealTypeLabels = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner',
  };

  const mealTypeColors = {
    breakfast: 'bg-amber-100 text-amber-700',
    lunch: 'bg-emerald-100 text-emerald-700',
    dinner: 'bg-violet-100 text-violet-700',
  };

  return (
    <motion.div
      layout
      className={`bg-white rounded-2xl shadow-card overflow-hidden ${completed ? 'opacity-60' : ''}`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left"
      >
        <div className="flex gap-4 p-4">
          {/* Image placeholder */}
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex-shrink-0 overflow-hidden">
            {image ? (
              <div className="w-full h-full bg-gray-200" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-1 ${mealTypeColors[mealType]}`}>
              {mealTypeLabels[mealType]}
            </span>
            <h3 className={`font-display font-semibold text-base leading-tight ${completed ? 'line-through' : ''}`}>
              {name}
            </h3>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
                {calories} cal
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {prepTime} min
              </span>
            </div>
          </div>

          {/* Checkbox */}
          <div className="flex items-center" onClick={(e) => e.stopPropagation()}>
            <Checkbox
              checked={completed}
              onChange={() => onToggleComplete(id)}
            />
          </div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-gray-100">
              {/* Ingredients */}
              {ingredients.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-display font-semibold text-sm uppercase text-muted mb-2">
                    Ingredients
                  </h4>
                  <ul className="space-y-1">
                    {ingredients.map((ing, i) => (
                      <li key={i} className="text-sm flex justify-between">
                        <span>{ing.item}</span>
                        <span className="text-muted">{ing.amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Instructions */}
              {instructions.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-display font-semibold text-sm uppercase text-muted mb-2">
                    Instructions
                  </h4>
                  <ol className="space-y-2">
                    {instructions.map((step, i) => (
                      <li key={i} className="text-sm flex gap-3">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
