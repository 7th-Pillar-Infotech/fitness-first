'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import Checkbox from '@/components/ui/Checkbox';
import Toast from '@/components/ui/Toast';
import weeklyPlan from '@/data/mock/weekly-plan.json';

type CategoryKey = 'produce' | 'protein' | 'dairy' | 'pantry';

const categoryInfo: Record<CategoryKey, { label: string; icon: string; color: string }> = {
  produce: { label: 'Produce', icon: '🥬', color: 'bg-green-50 border-green-200' },
  protein: { label: 'Protein', icon: '🥩', color: 'bg-red-50 border-red-200' },
  dairy: { label: 'Dairy', icon: '🧀', color: 'bg-amber-50 border-amber-200' },
  pantry: { label: 'Pantry', icon: '🥫', color: 'bg-blue-50 border-blue-200' },
};

export default function GroceryPage() {
  const router = useRouter();
  const { groceryChecked, toggleGroceryItem } = useStore();
  const [showToast, setShowToast] = useState(false);

  const groceryList = weeklyPlan.groceryList;
  const categories = Object.keys(groceryList) as CategoryKey[];

  const totalItems = categories.reduce(
    (acc, cat) => acc + groceryList[cat].length,
    0
  );
  const checkedCount = Object.values(groceryChecked).filter(Boolean).length;
  const progress = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  const handleShare = () => {
    setShowToast(true);
  };

  return (
    <div className="mobile-viewport bg-white pb-8">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 bg-gradient-to-b from-surface to-white sticky top-0 z-20">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-card"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="headline-lg">This Week&apos;s Groceries</h1>
            <p className="text-sm text-muted">{checkedCount} of {totalItems} items</p>
          </div>
          <button
            onClick={handleShare}
            className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-light"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Grocery Lists */}
      <div className="px-6 space-y-6">
        {categories.map((category, catIndex) => {
          const items = groceryList[category];
          const info = categoryInfo[category];
          const categoryChecked = items.filter((item) => groceryChecked[item.id]).length;

          return (
            <motion.section
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-semibold flex items-center gap-2">
                  <span>{info.icon}</span>
                  {info.label}
                </h2>
                <span className="text-sm text-muted">
                  {categoryChecked}/{items.length}
                </span>
              </div>

              <div className={`rounded-2xl border ${info.color} overflow-hidden`}>
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: catIndex * 0.1 + index * 0.02 }}
                    className={`p-4 flex items-center justify-between ${
                      index < items.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <Checkbox
                      checked={!!groceryChecked[item.id]}
                      onChange={() => toggleGroceryItem(item.id)}
                      label={item.item}
                    />
                    <span className={`text-sm ${groceryChecked[item.id] ? 'text-muted line-through' : 'text-muted'}`}>
                      {item.amount}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="px-6 mt-8">
        <div className="p-4 bg-surface rounded-2xl text-center">
          <p className="text-sm text-muted mb-1">Estimated total</p>
          <p className="font-display font-bold text-2xl">~$85-120</p>
          <p className="text-xs text-muted mt-1">Based on average grocery prices</p>
        </div>
      </div>

      <Toast
        message="List copied! Share with your favorite grocery app."
        type="success"
        visible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
