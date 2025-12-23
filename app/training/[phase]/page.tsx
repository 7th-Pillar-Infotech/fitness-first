'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { TabBar } from '@/components/ui';

const phaseData: Record<string, {
  name: string;
  subtitle: string;
  weeks: string;
  focus: string[];
  days: { day: number; name: string; focus: string; duration: string; completed: boolean }[];
}> = {
  '1': {
    name: 'Foundation',
    subtitle: 'Build your base',
    weeks: '4 weeks',
    focus: ['Movement patterns', 'Core stability', 'Mobility'],
    days: [
      { day: 1, name: 'Full Body Intro', focus: 'Movement patterns', duration: '35 min', completed: true },
      { day: 2, name: 'Core & Mobility', focus: 'Stability', duration: '30 min', completed: true },
      { day: 3, name: 'Upper Body', focus: 'Push & Pull', duration: '40 min', completed: true },
      { day: 4, name: 'Lower Body', focus: 'Legs & Glutes', duration: '40 min', completed: false },
      { day: 5, name: 'Active Recovery', focus: 'Stretching', duration: '25 min', completed: false },
      { day: 6, name: 'Full Body Circuit', focus: 'Conditioning', duration: '45 min', completed: false },
      { day: 7, name: 'Rest & Reflect', focus: 'Recovery', duration: '20 min', completed: false },
    ],
  },
  '2': {
    name: 'Strength',
    subtitle: 'Progressive overload',
    weeks: '6 weeks',
    focus: ['Compound lifts', 'Hypertrophy', 'Power'],
    days: [
      { day: 1, name: 'Push Day', focus: 'Chest & Shoulders', duration: '50 min', completed: false },
      { day: 2, name: 'Pull Day', focus: 'Back & Biceps', duration: '50 min', completed: false },
      { day: 3, name: 'Leg Day', focus: 'Quads & Hamstrings', duration: '55 min', completed: false },
      { day: 4, name: 'Upper Power', focus: 'Explosive strength', duration: '45 min', completed: false },
      { day: 5, name: 'Lower Power', focus: 'Plyometrics', duration: '45 min', completed: false },
      { day: 6, name: 'Full Body', focus: 'Compound movements', duration: '55 min', completed: false },
      { day: 7, name: 'Mobility', focus: 'Recovery', duration: '30 min', completed: false },
    ],
  },
};

export default function PhasePage() {
  const params = useParams();
  const router = useRouter();
  const phaseId = params.phase as string;
  const phase = phaseData[phaseId] || phaseData['1'];

  const completedDays = phase.days.filter(d => d.completed).length;
  const progress = (completedDays / phase.days.length) * 100;

  return (
    <div className="mobile-viewport flex flex-col">
      <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="relative">
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-5 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-card"
        >
          <svg className="w-5 h-5 text-warm-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Hero */}
        <div className="hero-image h-48 bg-gradient-to-br from-terracotta to-terracotta-dark">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm opacity-80 uppercase tracking-wide"
            >
              Phase {phaseId}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="heading-script-xl"
            >
              {phase.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm opacity-80"
            >
              {phase.subtitle}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="px-5 -mt-6 relative z-10 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-warm p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-warm-text-light">{phase.weeks}</p>
              <p className="font-semibold text-warm-text">{completedDays}/{phase.days.length} days completed</p>
            </div>
            <div className="text-2xl font-bold text-terracotta">{Math.round(progress)}%</div>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* Focus tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {phase.focus.map((f, i) => (
              <span key={i} className="px-3 py-1 bg-cream-dark rounded-full text-xs text-warm-text">
                {f}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Days List */}
      <div className="px-5">
        <h2 className="font-script text-lg italic text-terracotta mb-4">Workout Days</h2>

        <div className="space-y-3">
          {phase.days.map((day, index) => {
            const isAccessible = day.completed || index === completedDays;
            const isCurrent = index === completedDays;

            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Link
                  href={isAccessible ? `/training/${phaseId}/${day.day}` : '#'}
                  className={!isAccessible ? 'pointer-events-none' : ''}
                >
                  <div className={`card-warm p-4 flex items-center gap-4 transition-all ${
                    !isAccessible ? 'opacity-40' : 'hover:shadow-card-hover'
                  } ${isCurrent ? 'ring-2 ring-terracotta' : ''}`}>
                    {/* Day number */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-script text-xl italic ${
                      day.completed ? 'bg-terracotta text-white' :
                      isCurrent ? 'bg-terracotta-light text-terracotta-dark' :
                      'bg-cream-dark text-warm-text-light'
                    }`}>
                      {day.completed ? (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                        </svg>
                      ) : (
                        day.day
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-warm-text">{day.name}</h3>
                        {isCurrent && (
                          <span className="px-2 py-0.5 bg-terracotta text-white text-xs rounded-full">
                            Up Next
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-warm-text-light">{day.focus} • {day.duration}</p>
                    </div>

                    {/* Arrow */}
                    {isAccessible && (
                      <svg className="w-5 h-5 text-warm-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>

      <TabBar />
    </div>
  );
}
