'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import recipesData from '@/data/mock/recipes.json';
import workoutsData from '@/data/mock/workouts.json';

export default function AdminDashboard() {
  const stats = [
    {
      label: 'Total Recipes',
      value: recipesData.length,
      change: '+2 this week',
      color: 'bg-amber-500',
      href: '/admin/recipes'
    },
    {
      label: 'Total Workouts',
      value: workoutsData.length,
      change: '+1 this week',
      color: 'bg-blue-500',
      href: '/admin/workouts'
    },
    {
      label: 'Free Content',
      value: recipesData.filter(r => r.tier === 'free').length + workoutsData.filter(w => w.tier === 'free').length,
      change: 'Active',
      color: 'bg-green-500',
      href: '/admin/settings'
    },
    {
      label: 'Premium Content',
      value: recipesData.filter(r => r.tier === 'premium').length + workoutsData.filter(w => w.tier === 'premium').length,
      change: 'Gated',
      color: 'bg-purple-500',
      href: '/admin/settings'
    },
  ];

  const recentRecipes = recipesData.slice(0, 5);
  const recentWorkouts = workoutsData.slice(0, 5);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to the Fitness First CMS</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              href={stat.href}
              className="block bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <span className="font-display font-bold text-white text-xl">{stat.value}</span>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{stat.label}</h3>
              <p className="text-sm text-gray-500">{stat.change}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Content Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Recipes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-card overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-display font-bold text-xl">Recent Recipes</h2>
            <Link href="/admin/recipes" className="text-primary font-semibold text-sm hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentRecipes.map((recipe) => (
              <div key={recipe.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                  {recipe.category === 'breakfast' ? '🍳' : recipe.category === 'lunch' ? '🥗' : '🍽️'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{recipe.name}</p>
                  <p className="text-sm text-gray-500 capitalize">{recipe.category} · {recipe.calories} cal</p>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  recipe.tier === 'premium'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {recipe.tier}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Workouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-card overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-display font-bold text-xl">Recent Workouts</h2>
            <Link href="/admin/workouts" className="text-primary font-semibold text-sm hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentWorkouts.map((workout) => (
              <div key={workout.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                  {workout.category === 'strength' ? '🏋️' : workout.category === 'cardio' ? '🏃' : workout.category === 'core' ? '🔥' : '🧘'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{workout.name}</p>
                  <p className="text-sm text-gray-500">{workout.duration} min · {workout.difficulty}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  workout.tier === 'premium'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {workout.tier}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 text-white"
      >
        <h2 className="font-display font-bold text-2xl mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/recipes"
            className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-colors"
          >
            + Add Recipe
          </Link>
          <Link
            href="/admin/workouts"
            className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-colors"
          >
            + Add Workout
          </Link>
          <Link
            href="/admin/plans"
            className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-colors"
          >
            Configure Plans
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
