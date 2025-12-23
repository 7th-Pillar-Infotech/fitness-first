'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { TabBar } from '@/components/ui';
import recipesData from '@/data/mock/recipes.json';

type Category = 'all' | 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export default function RecipesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: { id: Category; label: string; icon: string }[] = [
    { id: 'all', label: 'All', icon: '🍽️' },
    { id: 'breakfast', label: 'Breakfast', icon: '🌅' },
    { id: 'lunch', label: 'Lunch', icon: '☀️' },
    { id: 'dinner', label: 'Dinner', icon: '🌙' },
  ];

  const filteredRecipes = useMemo(() => {
    return recipesData.filter((recipe) => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || recipe.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="mobile-viewport flex flex-col">
      <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 sticky top-0 z-20 bg-cream/95 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-script-lg">Nutrition</h1>
          <p className="text-warm-text-light text-sm mt-1">Delicious, healthy recipes</p>
        </motion.div>

        {/* Search */}
        <div className="relative mt-4 mb-4">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-text-light"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl font-medium text-sm shadow-card focus:ring-2 focus:ring-terracotta transition-all"
          />
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-terracotta text-white'
                  : 'bg-white text-warm-text shadow-card'
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Today's Macros Summary */}
      <div className="px-5 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-warm p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-warm-text-light uppercase tracking-wide">Daily Macros</span>
            <span className="text-xs text-terracotta font-medium">1420 / 2200 kcal</span>
          </div>
          <div className="macro-grid">
            <div className="macro-item">
              <span className="text-lg font-bold text-warm-text">1420</span>
              <span className="macro-label">kcal</span>
            </div>
            <div className="macro-item">
              <span className="text-lg font-bold text-warm-text">85g</span>
              <span className="macro-label">protein</span>
            </div>
            <div className="macro-item">
              <span className="text-lg font-bold text-warm-text">120g</span>
              <span className="macro-label">carbs</span>
            </div>
            <div className="macro-item">
              <span className="text-lg font-bold text-warm-text">52g</span>
              <span className="macro-label">fat</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recipe Grid */}
      <div className="px-5">
        <h2 className="font-script text-lg italic text-terracotta mb-4">
          {activeCategory === 'all' ? 'All Recipes' : categories.find(c => c.id === activeCategory)?.label}
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <AnimatePresence>
            {filteredRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.03 }}
              >
                <Link href={`/recipes/${recipe.id}`}>
                  <div className="card-warm overflow-hidden">
                    {/* Image placeholder */}
                    <div className="aspect-[4/3] bg-cream-dark flex items-center justify-center">
                      <span className="text-4xl">
                        {recipe.category === 'breakfast' ? '🥣' :
                         recipe.category === 'lunch' ? '🥗' :
                         recipe.category === 'dinner' ? '🍲' : '🍎'}
                      </span>
                    </div>

                    <div className="p-3">
                      <h3 className="font-medium text-warm-text text-sm line-clamp-1">{recipe.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-terracotta font-medium">{recipe.calories} kcal</span>
                        <span className="text-xs text-warm-text-light">•</span>
                        <span className="text-xs text-warm-text-light">{recipe.prepTime + recipe.cookTime} min</span>
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        <span className="px-2 py-0.5 bg-cream-dark rounded-full text-xs text-warm-text-light">
                          {recipe.protein}g protein
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl mb-3 block">🔍</span>
            <p className="text-warm-text-light">No recipes found matching your criteria.</p>
          </div>
        )}
      </div>
      </div>

      <TabBar />
    </div>
  );
}
