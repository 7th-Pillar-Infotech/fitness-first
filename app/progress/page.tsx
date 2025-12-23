'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TabBar } from '@/components/ui';

interface WeighIn {
  date: string;
  weight: number;
  note?: string;
}

interface ProgressPhoto {
  id: number;
  date: string;
  type: 'front' | 'side' | 'back';
  placeholder: string;
}

const weighIns: WeighIn[] = [
  { date: '2024-12-23', weight: 75.2, note: 'Monday weigh-in' },
  { date: '2024-12-16', weight: 75.8 },
  { date: '2024-12-09', weight: 76.1, note: 'Started new program' },
  { date: '2024-12-02', weight: 76.5 },
  { date: '2024-11-25', weight: 77.0 },
  { date: '2024-11-18', weight: 77.3 },
];

const progressPhotos: ProgressPhoto[] = [
  { id: 1, date: '2024-12-23', type: 'front', placeholder: '📷' },
  { id: 2, date: '2024-12-23', type: 'side', placeholder: '📷' },
  { id: 3, date: '2024-12-09', type: 'front', placeholder: '📷' },
  { id: 4, date: '2024-12-09', type: 'side', placeholder: '📷' },
  { id: 5, date: '2024-11-25', type: 'front', placeholder: '📷' },
  { id: 6, date: '2024-11-25', type: 'side', placeholder: '📷' },
];

export default function ProgressPage() {
  const [activeTab, setActiveTab] = useState<'weight' | 'photos'>('weight');
  const [showAddWeight, setShowAddWeight] = useState(false);
  const [newWeight, setNewWeight] = useState('');

  const startWeight = weighIns[weighIns.length - 1].weight;
  const currentWeight = weighIns[0].weight;
  const weightLoss = startWeight - currentWeight;
  const percentLoss = ((weightLoss / startWeight) * 100).toFixed(1);

  // Chart calculations
  const minWeight = Math.min(...weighIns.map((w) => w.weight)) - 1;
  const maxWeight = Math.max(...weighIns.map((w) => w.weight)) + 1;
  const range = maxWeight - minWeight;

  return (
    <div className="mobile-viewport flex flex-col">
      <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-script-lg">Progress</h1>
          <p className="text-warm-text-light text-sm mt-1">Track your transformation journey</p>
        </motion.div>
      </div>

      {/* Stats Overview */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-warm p-5"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-terracotta">{currentWeight}</p>
              <p className="text-xs text-warm-text-light">Current (kg)</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-burgundy">-{weightLoss.toFixed(1)}</p>
              <p className="text-xs text-warm-text-light">Lost (kg)</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-warm-text">{percentLoss}%</p>
              <p className="text-xs text-warm-text-light">Progress</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tab Toggle */}
      <div className="px-5 mb-4">
        <div className="tab-toggle">
          <button
            onClick={() => setActiveTab('weight')}
            className={`tab-toggle-item ${activeTab === 'weight' ? 'active' : ''}`}
          >
            Weight
          </button>
          <button
            onClick={() => setActiveTab('photos')}
            className={`tab-toggle-item ${activeTab === 'photos' ? 'active' : ''}`}
          >
            Photos
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'weight' ? (
          <motion.div
            key="weight"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-5"
          >
            {/* Weight Chart */}
            <div className="card-warm p-5 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-script text-lg italic text-terracotta">Weight Trend</h3>
                <span className="text-xs text-warm-text-light">Last 6 weeks</span>
              </div>

              {/* Simple line chart */}
              <div className="h-40 relative">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="border-t border-cream-dark flex items-center">
                      <span className="text-xs text-warm-text-light -translate-x-8 w-8 text-right">
                        {(maxWeight - (range / 4) * i).toFixed(0)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Chart area */}
                <svg className="w-full h-full" preserveAspectRatio="none">
                  {/* Line */}
                  <polyline
                    fill="none"
                    stroke="#D4956A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={weighIns
                      .map((w, i) => {
                        const x = (i / (weighIns.length - 1)) * 100;
                        const y = ((maxWeight - w.weight) / range) * 100;
                        return `${x}%,${y}%`;
                      })
                      .reverse()
                      .join(' ')}
                  />
                  {/* Dots */}
                  {weighIns.map((w, i) => {
                    const x = ((weighIns.length - 1 - i) / (weighIns.length - 1)) * 100;
                    const y = ((maxWeight - w.weight) / range) * 100;
                    return (
                      <circle
                        key={i}
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="4"
                        fill={i === 0 ? '#D4956A' : '#F5EFE6'}
                        stroke="#D4956A"
                        strokeWidth="2"
                      />
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Add Weight Button */}
            <button
              onClick={() => setShowAddWeight(true)}
              className="btn-primary w-full mb-4"
            >
              + Log Today&apos;s Weight
            </button>

            {/* Weight History */}
            <h3 className="font-script text-lg italic text-terracotta mb-3">History</h3>
            <div className="space-y-2">
              {weighIns.map((entry, index) => {
                const prevWeight = weighIns[index + 1]?.weight;
                const diff = prevWeight ? entry.weight - prevWeight : 0;

                return (
                  <motion.div
                    key={entry.date}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="card-warm p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-warm-text">{entry.weight} kg</p>
                      <p className="text-xs text-warm-text-light">
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      diff < 0 ? 'bg-terracotta-light/30 text-terracotta-dark' :
                      diff > 0 ? 'bg-burgundy/10 text-burgundy' :
                      'bg-cream-dark text-warm-text-light'
                    }`}>
                      {diff > 0 ? '+' : ''}{diff.toFixed(1)} kg
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="photos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-5"
          >
            {/* Upload Button */}
            <div className="card-warm p-5 mb-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-cream-dark flex items-center justify-center mb-3">
                <svg className="w-8 h-8 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-medium text-warm-text mb-1">Take Progress Photo</h3>
              <p className="text-sm text-warm-text-light mb-4">Front, side, or back view</p>
              <button className="btn-primary">
                Upload Photo
              </button>
            </div>

            {/* Photo Gallery */}
            <h3 className="font-script text-lg italic text-terracotta mb-3">Photo Timeline</h3>

            {/* Group photos by date */}
            {['2024-12-23', '2024-12-09', '2024-11-25'].map((date, dateIndex) => {
              const datePhotos = progressPhotos.filter((p) => p.date === date);
              return (
                <motion.div
                  key={date}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + dateIndex * 0.1 }}
                  className="mb-4"
                >
                  <p className="text-sm text-warm-text-light mb-2">
                    {new Date(date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {datePhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="aspect-[3/4] rounded-2xl bg-cream-dark flex flex-col items-center justify-center"
                      >
                        <span className="text-4xl mb-2">{photo.placeholder}</span>
                        <span className="text-xs text-warm-text-light capitalize">{photo.type}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {/* Compare View */}
            <div className="card-warm p-5 mt-4">
              <h3 className="font-script text-lg italic text-terracotta mb-3">Compare Progress</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="aspect-[3/4] rounded-2xl bg-cream-dark flex flex-col items-center justify-center mb-2">
                    <span className="text-3xl mb-1">📷</span>
                    <span className="text-xs text-warm-text-light">Nov 25</span>
                  </div>
                  <p className="text-center text-sm text-warm-text">Before</p>
                </div>
                <div>
                  <div className="aspect-[3/4] rounded-2xl bg-cream-dark flex flex-col items-center justify-center mb-2">
                    <span className="text-3xl mb-1">📷</span>
                    <span className="text-xs text-warm-text-light">Dec 23</span>
                  </div>
                  <p className="text-center text-sm text-warm-text">After</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* Add Weight Modal */}
      <AnimatePresence>
        {showAddWeight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end justify-center z-50"
            onClick={() => setShowAddWeight(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-w-md p-6"
            >
              <div className="w-12 h-1 bg-cream-dark rounded-full mx-auto mb-6" />

              <h3 className="font-script text-xl italic text-terracotta text-center mb-6">Log Weight</h3>

              <div className="mb-6">
                <label className="text-sm text-warm-text-light mb-2 block">Today&apos;s Weight</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    placeholder="75.0"
                    className="flex-1 px-4 py-3 bg-cream-dark rounded-xl text-2xl text-center font-medium text-warm-text"
                  />
                  <span className="text-warm-text-light">kg</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddWeight(false)}
                  className="flex-1 btn-outline py-4"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddWeight(false)}
                  className="flex-1 btn-primary py-4"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <TabBar />
    </div>
  );
}
