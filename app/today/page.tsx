'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { TabBar } from '@/components/ui';

export default function TodayPage() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  // Mock data
  const macros = {
    calories: { current: 1420, target: 2200 },
    protein: { current: 85, target: 140 },
    carbs: { current: 120, target: 220 },
    fat: { current: 52, target: 73 },
  };

  const habits = [
    { id: 1, name: '10,000 steps', completed: true, icon: '👟' },
    { id: 2, name: '1.8L water', completed: false, progress: 60, icon: '💧' },
    { id: 3, name: '8 hours sleep', completed: true, icon: '😴' },
  ];

  const habitsCompleted = habits.filter(h => h.completed).length;

  return (
    <div className="mobile-viewport flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-4">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-warm-text-light text-sm">{formattedDate}</p>
          <h1 className="heading-script-lg mt-1">Good morning</h1>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-5 space-y-4">
        {/* Training Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Link href="/training" className="block">
            <div className="card-warm p-5 relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-terracotta text-lg">⚡</span>
                    <span className="text-warm-text-light text-xs uppercase tracking-wide font-medium">Training</span>
                  </div>
                  <h3 className="font-script text-xl italic text-warm-text mb-1">Phase 1 - Foundation</h3>
                  <p className="text-sm text-warm-text-light">Day 3 of 7 • Upper Body</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-cream-dark flex items-center justify-center">
                  <svg className="w-6 h-6 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-4">
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: '43%' }} />
                </div>
                <p className="text-xs text-warm-text-light mt-1.5">3/7 days completed</p>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Nutrition Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Link href="/recipes" className="block">
            <div className="card-warm p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-terracotta text-lg">🍳</span>
                <span className="text-warm-text-light text-xs uppercase tracking-wide font-medium">Nutrition</span>
              </div>

              {/* Macros Grid */}
              <div className="macro-grid">
                <div className="macro-item">
                  <span className="macro-value">{macros.calories.current}</span>
                  <span className="macro-label">kcal</span>
                  <div className="w-10 h-1 bg-cream-dark rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-terracotta rounded-full"
                      style={{ width: `${(macros.calories.current / macros.calories.target) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="macro-item">
                  <span className="macro-value">{macros.protein.current}g</span>
                  <span className="macro-label">protein</span>
                  <div className="w-10 h-1 bg-cream-dark rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-burgundy rounded-full"
                      style={{ width: `${(macros.protein.current / macros.protein.target) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="macro-item">
                  <span className="macro-value">{macros.carbs.current}g</span>
                  <span className="macro-label">carbs</span>
                  <div className="w-10 h-1 bg-cream-dark rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-terracotta-light rounded-full"
                      style={{ width: `${(macros.carbs.current / macros.carbs.target) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="macro-item">
                  <span className="macro-value">{macros.fat.current}g</span>
                  <span className="macro-label">fat</span>
                  <div className="w-10 h-1 bg-cream-dark rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-warm-text-light rounded-full"
                      style={{ width: `${(macros.fat.current / macros.fat.target) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Habits Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/habits" className="block">
            <div className="card-warm p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-terracotta text-lg">✓</span>
                  <span className="text-warm-text-light text-xs uppercase tracking-wide font-medium">Daily Habits</span>
                </div>
                <span className="text-sm text-terracotta font-semibold">{habitsCompleted}/{habits.length}</span>
              </div>

              <div className="space-y-3">
                {habits.map((habit) => (
                  <div key={habit.id} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      habit.completed ? 'bg-terracotta text-white' : 'bg-cream-dark'
                    }`}>
                      {habit.completed ? '✓' : habit.icon}
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm ${habit.completed ? 'text-warm-text-light line-through' : 'text-warm-text'}`}>
                        {habit.name}
                      </span>
                    </div>
                    {!habit.completed && habit.progress && (
                      <span className="text-xs text-warm-text-light">{habit.progress}%</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Today's Meals Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-script text-xl italic text-terracotta">Today&apos;s Meals</h2>
            <Link href="/recipes" className="text-sm text-terracotta font-medium">View all</Link>
          </div>

          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
            {[
              { time: 'Breakfast', name: 'Avocado Toast', cal: 380, img: '🥑' },
              { time: 'Lunch', name: 'Grilled Chicken Salad', cal: 520, img: '🥗' },
              { time: 'Dinner', name: 'Salmon & Veggies', cal: 620, img: '🐟' },
            ].map((meal, i) => (
              <div key={i} className="flex-shrink-0 w-32">
                <div className="card-warm overflow-hidden">
                  <div className="h-20 bg-cream-dark flex items-center justify-center text-3xl">
                    {meal.img}
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-warm-text-light">{meal.time}</p>
                    <p className="text-sm font-medium text-warm-text truncate">{meal.name}</p>
                    <p className="text-xs text-terracotta mt-0.5">{meal.cal} kcal</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-3 pb-4"
        >
          <Link href="/grocery" className="block">
            <div className="card-warm p-3 text-center hover:shadow-card-hover transition-shadow">
              <div className="w-8 h-8 mx-auto rounded-full bg-cream-dark flex items-center justify-center mb-1.5">
                <svg className="w-4 h-4 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              </div>
              <p className="text-[10px] font-semibold text-warm-text whitespace-nowrap">Grocery List</p>
              <p className="text-[9px] text-warm-text-light">12 items</p>
            </div>
          </Link>
          <Link href="/progress" className="block">
            <div className="bg-gradient-to-br from-terracotta to-terracotta-dark p-3 rounded-2xl text-center hover:shadow-warm transition-shadow">
              <div className="w-8 h-8 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-1.5">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              </div>
              <p className="text-[10px] font-semibold text-white whitespace-nowrap">Track Progress</p>
              <p className="text-[9px] text-white/70">Weight & photos</p>
            </div>
          </Link>
        </motion.div>
      </div>
      </div>

      <TabBar />
    </div>
  );
}
