'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { TabBar } from '@/components/ui';

const phases = [
  {
    id: 1,
    name: 'Foundation',
    subtitle: 'Build your base',
    weeks: '4 weeks',
    days: 7,
    completedDays: 3,
    focus: ['Movement patterns', 'Core stability', 'Mobility'],
    color: 'terracotta',
  },
  {
    id: 2,
    name: 'Strength',
    subtitle: 'Progressive overload',
    weeks: '6 weeks',
    days: 7,
    completedDays: 0,
    focus: ['Compound lifts', 'Hypertrophy', 'Power'],
    color: 'burgundy',
    locked: true,
  },
  {
    id: 3,
    name: 'Performance',
    subtitle: 'Peak conditioning',
    weeks: '4 weeks',
    days: 7,
    completedDays: 0,
    focus: ['HIIT', 'Athleticism', 'Endurance'],
    color: 'warm-text',
    locked: true,
  },
];

export default function TrainingPage() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(1);

  return (
    <div className="mobile-viewport flex flex-col">
      <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-script-lg">Training</h1>
          <p className="text-warm-text-light text-sm mt-1">Your personalized workout program</p>
        </motion.div>
      </div>

      {/* Current Progress */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-warm p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-warm-text-light uppercase tracking-wide">Current Phase</p>
              <h3 className="font-script text-xl italic text-warm-text">Phase 1 - Foundation</h3>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-terracotta">43%</p>
              <p className="text-xs text-warm-text-light">complete</p>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: '43%' }} />
          </div>
        </motion.div>
      </div>

      {/* Phases */}
      <div className="px-5 space-y-4">
        <h2 className="font-script text-lg italic text-terracotta">Program Phases</h2>

        {phases.map((phase, index) => (
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + index * 0.05 }}
          >
            <div
              className={`card-warm overflow-hidden ${phase.locked ? 'opacity-60' : ''}`}
              onClick={() => !phase.locked && setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
            >
              {/* Phase Header */}
              <div className="p-5 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${
                        phase.id === 1 ? 'bg-terracotta' :
                        phase.id === 2 ? 'bg-burgundy' : 'bg-warm-text'
                      }`} />
                      <span className="text-xs text-warm-text-light uppercase tracking-wide">
                        Phase {phase.id} • {phase.weeks}
                      </span>
                    </div>
                    <h3 className="font-script text-xl italic text-warm-text">{phase.name}</h3>
                    <p className="text-sm text-warm-text-light">{phase.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {phase.locked ? (
                      <div className="w-10 h-10 rounded-full bg-cream-dark flex items-center justify-center">
                        <svg className="w-5 h-5 text-warm-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                    ) : (
                      <motion.div
                        animate={{ rotate: expandedPhase === phase.id ? 180 : 0 }}
                        className="w-10 h-10 rounded-full bg-cream-dark flex items-center justify-center"
                      >
                        <svg className="w-5 h-5 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Progress indicator */}
                {!phase.locked && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-warm-text-light mb-1">
                      <span>{phase.completedDays}/{phase.days} days</span>
                      <span>{Math.round((phase.completedDays / phase.days) * 100)}%</span>
                    </div>
                    <div className="progress-bar h-1.5">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${(phase.completedDays / phase.days) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedPhase === phase.id && !phase.locked && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-cream-dark pt-4">
                      {/* Focus areas */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {phase.focus.map((f, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-cream-dark rounded-full text-xs text-warm-text"
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      {/* Day buttons */}
                      <div className="space-y-2">
                        {[1, 2, 3, 4, 5, 6, 7].map((day) => {
                          const isCompleted = day <= phase.completedDays;
                          const isCurrent = day === phase.completedDays + 1;
                          return (
                            <Link
                              key={day}
                              href={`/training/${phase.id}/${day}`}
                              className={`block w-full ${isCompleted || isCurrent ? '' : 'pointer-events-none opacity-50'}`}
                            >
                              <div className={`day-button flex items-center justify-between ${
                                isCompleted ? 'bg-cream-dark !text-warm-text' : ''
                              }`}>
                                <span>Day {day}</span>
                                {isCompleted && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                  </svg>
                                )}
                                {isCurrent && (
                                  <span className="text-sm opacity-80">Start</span>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
      </div>

      <TabBar />
    </div>
  );
}
