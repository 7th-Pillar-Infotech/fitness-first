'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { TabBar, Card, Button } from '@/components/ui';

export default function ProfilePage() {
  const router = useRouter();
  const { name, goal, duration, calories, resetStore } = useStore();

  const goalLabels = {
    'fat-loss': 'Fat Loss',
    'build-strength': 'Build Strength',
    'glow-up': 'Glow Up',
  };

  const handleReset = () => {
    if (confirm('This will reset all your data and start fresh. Continue?')) {
      resetStore();
      router.push('/onboarding');
    }
  };

  const handleAdmin = () => {
    router.push('/admin');
  };

  return (
    <div className="mobile-viewport bg-white pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 bg-gradient-to-b from-surface to-white">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {/* Avatar */}
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-3xl font-display font-bold shadow-glow">
            {name ? name.charAt(0).toUpperCase() : '?'}
          </div>
          <h1 className="font-display font-bold text-2xl">{name || 'Guest'}</h1>
          <p className="text-muted">Member since Dec 2025</p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-6 space-y-6">
        {/* Current Plan */}
        <section>
          <h2 className="font-display font-semibold text-sm uppercase text-muted mb-3">
            Current Plan
          </h2>
          <Card padding="lg">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                <span className="text-2xl">
                  {goal === 'fat-loss' ? '🔥' : goal === 'build-strength' ? '💪' : goal === 'glow-up' ? '✨' : '🎯'}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg">
                  {goal ? goalLabels[goal] : 'No Plan'} Journey
                </h3>
                <p className="text-sm text-muted">
                  {duration ? `${duration} weeks` : '0 weeks'} · {calories || 0} cal/day
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
              <div>
                <span className="font-display font-bold text-xl text-primary">Week 1</span>
                <span className="text-xs text-muted block">Current</span>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-accent">23</span>
                <span className="text-xs text-muted block">Meals Done</span>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-purple-500">5</span>
                <span className="text-xs text-muted block">Workouts</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Premium Upgrade */}
        <section>
          <Card padding="lg" className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg text-amber-900">Go Premium</h3>
                <p className="text-sm text-amber-700">Unlock all recipes & features</p>
              </div>
              <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Card>
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="font-display font-semibold text-sm uppercase text-muted mb-3">
            Quick Links
          </h2>
          <div className="space-y-2">
            {[
              { icon: '📊', label: 'Progress & Stats', action: () => {} },
              { icon: '⚙️', label: 'Preferences', action: () => {} },
              { icon: '🔔', label: 'Notifications', action: () => {} },
              { icon: '❓', label: 'Help & Support', action: () => {} },
            ].map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                className="w-full flex items-center gap-4 p-4 bg-surface rounded-xl hover:bg-gray-100 transition-colors"
              >
                <span className="text-xl">{link.icon}</span>
                <span className="flex-1 text-left font-medium">{link.label}</span>
                <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </section>

        {/* Admin Access (for demo) */}
        <section>
          <h2 className="font-display font-semibold text-sm uppercase text-muted mb-3">
            Demo Controls
          </h2>
          <div className="space-y-3">
            <Button onClick={handleAdmin} variant="secondary" fullWidth>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Open Admin CMS
            </Button>
            <Button onClick={handleReset} variant="ghost" fullWidth>
              <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset & Start Over
            </Button>
          </div>
        </section>

        {/* App Version */}
        <div className="text-center py-4 text-xs text-muted">
          <p>Fitness First v1.0.0</p>
          <p>Prototype Demo</p>
        </div>
      </div>

      <TabBar />
    </div>
  );
}
