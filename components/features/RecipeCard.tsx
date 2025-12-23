'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface RecipeCardProps {
  id: string;
  name: string;
  calories: number;
  protein: number;
  prepTime: number;
  image?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  tier?: 'free' | 'premium';
}

export default function RecipeCard({
  id,
  name,
  calories,
  protein,
  prepTime,
  image,
  isFavorite,
  onToggleFavorite,
  tier = 'free',
}: RecipeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative"
    >
      <Link href={`/recipes/${id}`} className="block">
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          {/* Image */}
          <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200">
            {image ? (
              <div className="w-full h-full bg-gray-200" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}

            {/* Premium badge */}
            {tier === 'premium' && (
              <div className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-amber-400 to-amber-500 text-white text-xs font-bold rounded-full shadow-lg">
                PREMIUM
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-3">
            <h3 className="font-display font-semibold text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
              {name}
            </h3>
            <div className="flex items-center gap-2 mt-2 text-xs text-muted">
              <span>{calories} cal</span>
              <span className="w-1 h-1 rounded-full bg-muted" />
              <span>{protein}g protein</span>
              <span className="w-1 h-1 rounded-full bg-muted" />
              <span>{prepTime}m</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Favorite button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite(id);
        }}
        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur rounded-full shadow-md"
      >
        <motion.svg
          animate={{ scale: isFavorite ? [1, 1.3, 1] : 1 }}
          className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
          viewBox="0 0 24 24"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </motion.svg>
      </button>
    </motion.div>
  );
}
