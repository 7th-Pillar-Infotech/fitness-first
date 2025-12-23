'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Button from '../ui/Button';

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

interface WorkoutCardProps {
  id: string;
  name: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  equipment: string[];
  exercises: Exercise[];
  completed: boolean;
  onToggleComplete: (id: string) => void;
}

export default function WorkoutCard({
  id,
  name,
  duration,
  difficulty,
  equipment,
  exercises,
  completed,
  onToggleComplete,
}: WorkoutCardProps) {
  const [expanded, setExpanded] = useState(false);

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-amber-100 text-amber-700',
    hard: 'bg-red-100 text-red-700',
  };

  const difficultyLabels = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
  };

  return (
    <motion.div
      layout
      className={`bg-gradient-to-br from-surface-dark to-dark-card text-white rounded-2xl shadow-lg overflow-hidden ${completed ? 'opacity-60' : ''}`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left"
      >
        <div className="p-5">
          <div className="flex items-start justify-between mb-3">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${difficultyColors[difficulty]}`}>
              {difficultyLabels[difficulty]}
            </span>
            {completed && (
              <span className="flex items-center gap-1 text-accent text-sm font-semibold">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
                Done
              </span>
            )}
          </div>

          <h3 className={`font-display font-bold text-xl ${completed ? 'line-through opacity-70' : ''}`}>
            {name}
          </h3>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {duration} min
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              {exercises.length} exercises
            </span>
          </div>

          {equipment.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {equipment.map((eq) => (
                <span key={eq} className="px-2 py-1 bg-white/10 rounded-md text-xs capitalize">
                  {eq}
                </span>
              ))}
            </div>
          )}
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
            <div className="px-5 pb-5 border-t border-white/10">
              <h4 className="font-display font-semibold text-sm uppercase text-gray-400 mt-4 mb-3">
                Exercises
              </h4>
              <div className="space-y-3">
                {exercises.map((exercise, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/20 text-primary text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium">{exercise.name}</p>
                      <p className="text-sm text-gray-400">
                        {exercise.sets} sets x {exercise.reps}
                        {exercise.rest !== 'none' && ` • ${exercise.rest} rest`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5" onClick={(e) => e.stopPropagation()}>
                <Button
                  onClick={() => onToggleComplete(id)}
                  fullWidth
                  variant={completed ? 'outline' : 'primary'}
                >
                  {completed ? 'Mark Incomplete' : 'Complete Workout'}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
