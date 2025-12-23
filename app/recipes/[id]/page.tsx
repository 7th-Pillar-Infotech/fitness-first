'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import recipesData from '@/data/mock/recipes.json';

export default function RecipeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [isFavorite, setIsFavorite] = useState(false);

  const recipe = useMemo(() => {
    return recipesData.find((r) => r.id === params.id);
  }, [params.id]);

  if (!recipe) {
    return (
      <div className="mobile-viewport flex items-center justify-center">
        <p className="text-warm-text-light">Recipe not found</p>
      </div>
    );
  }

  const totalTime = recipe.prepTime + recipe.cookTime;

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="mobile-viewport pb-8">
      {/* Hero Image */}
      <div className="relative h-56 bg-gradient-to-br from-cream-dark to-terracotta-light/30">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl">
            {recipe.category === 'breakfast' ? '🥣' :
             recipe.category === 'lunch' ? '🥗' :
             recipe.category === 'dinner' ? '🍲' : '🍎'}
          </span>
        </div>

        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-5 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-card"
        >
          <svg className="w-5 h-5 text-warm-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Favorite button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-6 right-5 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-card"
        >
          <motion.svg
            animate={{ scale: isFavorite ? [1, 1.3, 1] : 1 }}
            className={`w-5 h-5 ${isFavorite ? 'text-terracotta fill-current' : 'text-warm-text-light'}`}
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </motion.svg>
        </button>
      </div>

      {/* Content */}
      <div className="px-5 -mt-8 relative">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="card-warm p-5"
        >
          {/* Category tag */}
          <span className="inline-block px-3 py-1 bg-cream-dark rounded-full text-xs text-warm-text-light capitalize mb-3">
            {recipe.category}
          </span>

          {/* Title */}
          <h1 className="font-script text-2xl italic text-warm-text mb-2">{recipe.name}</h1>

          {/* Quick stats */}
          <div className="flex items-center gap-4 text-sm text-warm-text-light mb-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {totalTime} min
            </span>
            <span>•</span>
            <span>{recipe.servings} servings</span>
          </div>

          {/* Macros Grid */}
          <div className="macro-grid py-4 border-t border-b border-cream-dark">
            <div className="macro-item">
              <span className="text-xl font-bold text-terracotta">{recipe.calories}</span>
              <span className="macro-label">kcal</span>
            </div>
            <div className="macro-item">
              <span className="text-xl font-bold text-burgundy">{recipe.protein}g</span>
              <span className="macro-label">protein</span>
            </div>
            <div className="macro-item">
              <span className="text-xl font-bold text-terracotta-light">{recipe.carbs}g</span>
              <span className="macro-label">carbs</span>
            </div>
            <div className="macro-item">
              <span className="text-xl font-bold text-warm-text">{recipe.fat}g</span>
              <span className="macro-label">fat</span>
            </div>
          </div>
        </motion.div>

        {/* Tab Toggle */}
        <div className="mt-4 mb-4">
          <div className="tab-toggle">
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`tab-toggle-item ${activeTab === 'ingredients' ? 'active' : ''}`}
            >
              Ingredients
            </button>
            <button
              onClick={() => setActiveTab('instructions')}
              className={`tab-toggle-item ${activeTab === 'instructions' ? 'active' : ''}`}
            >
              Instructions
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'ingredients' ? (
            <motion.div
              key="ingredients"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-script text-lg italic text-terracotta">Ingredients</h2>
                <span className="text-xs text-warm-text-light">
                  {Object.values(checkedIngredients).filter(Boolean).length}/{recipe.ingredients.length} checked
                </span>
              </div>

              <div className="space-y-2">
                {recipe.ingredients.map((ing, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    onClick={() => toggleIngredient(index)}
                    className={`card-warm p-4 flex items-center justify-between cursor-pointer transition-all ${
                      checkedIngredients[index] ? 'bg-terracotta-light/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        checkedIngredients[index]
                          ? 'border-terracotta bg-terracotta'
                          : 'border-warm-text-light'
                      }`}>
                        {checkedIngredients[index] && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${checkedIngredients[index] ? 'text-warm-text-light line-through' : 'text-warm-text'}`}>
                        {ing.item}
                      </span>
                    </div>
                    <span className="text-sm text-warm-text-light">{ing.amount}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="instructions"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-script text-lg italic text-terracotta mb-3">Instructions</h2>

              <div className="space-y-4">
                {recipe.instructions.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-terracotta text-white font-bold flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm text-warm-text leading-relaxed">{step}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add to Plan Button */}
        <div className="mt-6 pb-4">
          <button className="btn-primary w-full flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add to My Plan
          </button>
        </div>
      </div>
    </div>
  );
}
