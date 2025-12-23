'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function PlanRevealPage() {
  const router = useRouter();
  const [revealed, setRevealed] = useState(false);
  const { name, goal, duration, calories } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const goalLabels = {
    'fat-loss': 'Fat Loss',
    'build-strength': 'Build Strength',
    'glow-up': 'Glow Up',
  };

  const goalIcons = {
    'fat-loss': '🔥',
    'build-strength': '💪',
    'glow-up': '✨',
  };

  return (
    <div className="mobile-viewport bg-gradient-to-b from-surface-dark to-dark-bg flex flex-col relative overflow-hidden">
      {/* Celebration particles */}
      {revealed && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: i % 2 === 0 ? '#FF4D00' : '#00D4AA',
                left: `${Math.random() * 100}%`,
                top: '-10px',
              }}
              animate={{
                y: [0, 900],
                rotate: [0, 360],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 0.5,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col px-6 py-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
            <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="headline-xl text-white mb-2">YOUR PLAN IS READY</h1>
          <p className="text-gray-400 text-lg">
            Let&apos;s make it happen, {name || 'champ'}!
          </p>
        </motion.div>

        {/* Plan Summary Card */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card padding="lg" className="mb-6">
            <div className="text-center mb-6">
              <span className="text-4xl">{goal ? goalIcons[goal] : '🎯'}</span>
              <h2 className="font-display font-bold text-xl mt-2">
                {goal ? goalLabels[goal] : 'Your Goal'} Plan
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-surface rounded-xl">
                <span className="font-display font-bold text-xl text-primary">{duration || 8}</span>
                <span className="text-muted text-xs block">weeks</span>
              </div>
              <div className="p-2 bg-surface rounded-xl">
                <span className="font-display font-bold text-lg text-primary">{calories || 1600}</span>
                <span className="text-muted text-xs block">cal/day</span>
              </div>
              <div className="p-2 bg-surface rounded-xl">
                <span className="font-display font-bold text-xl text-primary">6</span>
                <span className="text-muted text-xs block">workouts</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Week 1 Preview */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <h3 className="font-display font-semibold text-sm uppercase text-gray-400 mb-3">
            Week 1 at a glance
          </h3>
          <Card padding="md" className="mb-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-surface rounded-xl">
                <span className="text-xl">🍳</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm">21 balanced meals</p>
                  <p className="text-xs text-muted">Breakfast, lunch & dinner planned</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface rounded-xl">
                <span className="text-xl">🏋️</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm">6 targeted workouts</p>
                  <p className="text-xs text-muted">Strength, cardio & recovery mix</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-surface rounded-xl">
                <span className="text-xl">🛒</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm">Smart grocery list</p>
                  <p className="text-xs text-muted">Organized by category</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="safe-bottom"
        >
          <Button
            onClick={() => router.push('/today')}
            fullWidth
            size="xl"
          >
            Start Your Journey
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
