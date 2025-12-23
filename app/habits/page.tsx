'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TabBar } from '@/components/ui';

interface Habit {
  id: number;
  name: string;
  icon: string;
  target: string;
  current: number;
  max: number;
  unit: string;
  completed: boolean;
}

const defaultHabits: Habit[] = [
  { id: 1, name: '10,000 Steps', icon: '👟', target: '10,000 steps', current: 7234, max: 10000, unit: 'steps', completed: false },
  { id: 2, name: 'Drink Water', icon: '💧', target: '1.8L water', current: 1.2, max: 1.8, unit: 'L', completed: false },
  { id: 3, name: 'Sleep 8 Hours', icon: '😴', target: '8 hours', current: 8, max: 8, unit: 'hrs', completed: true },
  { id: 4, name: 'Eat Protein', icon: '🥩', target: '140g protein', current: 95, max: 140, unit: 'g', completed: false },
  { id: 5, name: 'Stretch', icon: '🧘', target: '10 min stretch', current: 10, max: 10, unit: 'min', completed: true },
  { id: 6, name: 'No Sugar', icon: '🍬', target: 'Avoid added sugar', current: 1, max: 1, unit: '', completed: true },
];

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const today = new Date().getDay();
const adjustedToday = today === 0 ? 6 : today - 1;

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [journalEntry, setJournalEntry] = useState('');
  const [showJournal, setShowJournal] = useState(false);

  const completedCount = habits.filter((h) => h.completed).length;
  const totalCount = habits.length;
  const progress = (completedCount / totalCount) * 100;

  const toggleHabit = (id: number) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, completed: !h.completed, current: !h.completed ? h.max : 0 } : h
      )
    );
  };

  // Week streak data (mock)
  const weekStreak = [true, true, true, false, true, true, null]; // null = today

  return (
    <div className="mobile-viewport flex flex-col">
      <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-script-lg">Daily Habits</h1>
          <p className="text-warm-text-light text-sm mt-1">Build consistency, transform your life</p>
        </motion.div>
      </div>

      {/* Progress Overview */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-warm p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-warm-text-light uppercase tracking-wide">Today&apos;s Progress</p>
              <p className="text-2xl font-bold text-warm-text">{completedCount}/{totalCount} completed</p>
            </div>
            <div className="relative w-16 h-16">
              <svg className="w-full h-full progress-ring-terracotta" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#F5EFE6"
                  strokeWidth="6"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#D4956A"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={175.93}
                  strokeDashoffset={175.93 * (1 - progress / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-terracotta">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>

          {/* Week Streak */}
          <div className="border-t border-cream-dark pt-4">
            <p className="text-xs text-warm-text-light mb-3">This Week</p>
            <div className="flex justify-between">
              {weekDays.map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-1.5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                    i === adjustedToday
                      ? 'bg-terracotta text-white ring-2 ring-terracotta ring-offset-2'
                      : weekStreak[i]
                      ? 'bg-terracotta text-white'
                      : weekStreak[i] === false
                      ? 'bg-cream-dark text-warm-text-light'
                      : 'bg-cream-dark text-warm-text-light'
                  }`}>
                    {weekStreak[i] === true ? '✓' : i === adjustedToday ? '•' : ''}
                  </div>
                  <span className={`text-xs ${i === adjustedToday ? 'text-terracotta font-medium' : 'text-warm-text-light'}`}>
                    {day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Habits List */}
      <div className="px-5 space-y-3">
        <h2 className="font-script text-lg italic text-terracotta">Today&apos;s Checklist</h2>

        {habits.map((habit, index) => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + index * 0.05 }}
          >
            <div
              onClick={() => toggleHabit(habit.id)}
              className={`habit-checkbox cursor-pointer ${habit.completed ? 'checked' : 'unchecked'}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{habit.icon}</span>
                <div>
                  <p className={`font-medium ${habit.completed ? 'text-white' : 'text-terracotta'}`}>
                    {habit.name}
                  </p>
                  <p className={`text-xs ${habit.completed ? 'text-white/70' : 'text-warm-text-light'}`}>
                    {habit.target}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {!habit.completed && habit.unit && (
                  <div className="text-right">
                    <p className="text-sm font-medium text-terracotta">
                      {habit.current}{habit.unit}
                    </p>
                    <div className="w-16 h-1.5 bg-cream-dark rounded-full overflow-hidden">
                      <div
                        className="h-full bg-terracotta rounded-full"
                        style={{ width: `${(habit.current / habit.max) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  habit.completed ? 'border-white bg-white/20' : 'border-terracotta'
                }`}>
                  {habit.completed && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Journal Section */}
      <div className="px-5 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={() => setShowJournal(!showJournal)}
            className="w-full card-warm p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">📝</span>
              <div className="text-left">
                <p className="font-medium text-warm-text">Daily Journal</p>
                <p className="text-xs text-warm-text-light">Reflect on your day</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: showJournal ? 180 : 0 }}
              className="w-8 h-8 rounded-full bg-cream-dark flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          </button>

          <AnimatePresence>
            {showJournal && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="card-warm mt-3 p-4">
                  <p className="text-sm text-warm-text-light mb-3">How are you feeling today?</p>

                  {/* Mood selector */}
                  <div className="flex justify-around mb-4">
                    {['😊', '😐', '😔', '💪', '😴'].map((emoji) => (
                      <button
                        key={emoji}
                        className="w-12 h-12 rounded-full bg-cream-dark flex items-center justify-center text-2xl hover:bg-terracotta-light transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>

                  <textarea
                    value={journalEntry}
                    onChange={(e) => setJournalEntry(e.target.value)}
                    placeholder="Write about your day, wins, challenges, or anything on your mind..."
                    className="w-full p-4 bg-cream-dark rounded-xl text-warm-text placeholder:text-warm-text-light resize-none h-32"
                  />

                  <button className="btn-primary w-full mt-3">
                    Save Entry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Motivational Quote */}
      <div className="px-5 mt-6 pb-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-6"
        >
          <p className="font-script text-lg italic text-terracotta">&ldquo;Small daily improvements lead to stunning results.&rdquo;</p>
          <p className="text-xs text-warm-text-light mt-2">— Robin Sharma</p>
        </motion.div>
      </div>
      </div>

      <TabBar />
    </div>
  );
}
