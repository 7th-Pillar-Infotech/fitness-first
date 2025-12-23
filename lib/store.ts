import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Goal = 'fat-loss' | 'build-strength' | 'glow-up';
export type Duration = 4 | 8 | 12;
export type Calories = 1400 | 1600 | 1900 | 2200;
export type DietPreference = 'plant-based' | 'eggs-ok' | 'dairy-ok' | 'no-restrictions';
export type WorkoutLocation = 'home' | 'gym' | 'both';
export type Equipment = 'dumbbells' | 'bands' | 'kettlebell' | 'pullup-bar' | 'bench';

interface UserState {
  // Onboarding data
  name: string;
  goal: Goal | null;
  duration: Duration | null;
  calories: Calories | null;
  dietPreferences: DietPreference[];
  workoutLocation: WorkoutLocation | null;
  equipment: Equipment[];

  // App state
  onboardingComplete: boolean;
  currentDay: number;
  completedMeals: Record<string, boolean>;
  completedWorkouts: Record<string, boolean>;
  favoriteRecipes: string[];
  groceryChecked: Record<string, boolean>;

  // Actions
  setName: (name: string) => void;
  setGoal: (goal: Goal) => void;
  setDuration: (duration: Duration) => void;
  setCalories: (calories: Calories) => void;
  toggleDietPreference: (pref: DietPreference) => void;
  setWorkoutLocation: (location: WorkoutLocation) => void;
  toggleEquipment: (eq: Equipment) => void;
  completeOnboarding: () => void;
  setCurrentDay: (day: number) => void;
  toggleMealComplete: (mealId: string) => void;
  toggleWorkoutComplete: (workoutId: string) => void;
  toggleFavorite: (recipeId: string) => void;
  toggleGroceryItem: (itemId: string) => void;
  resetStore: () => void;
}

const initialState = {
  name: '',
  goal: null as Goal | null,
  duration: null as Duration | null,
  calories: null as Calories | null,
  dietPreferences: [] as DietPreference[],
  workoutLocation: null as WorkoutLocation | null,
  equipment: [] as Equipment[],
  onboardingComplete: false,
  currentDay: 0,
  completedMeals: {} as Record<string, boolean>,
  completedWorkouts: {} as Record<string, boolean>,
  favoriteRecipes: [] as string[],
  groceryChecked: {} as Record<string, boolean>,
};

export const useStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,

      setName: (name) => set({ name }),

      setGoal: (goal) => set({ goal }),

      setDuration: (duration) => set({ duration }),

      setCalories: (calories) => set({ calories }),

      toggleDietPreference: (pref) => set((state) => ({
        dietPreferences: state.dietPreferences.includes(pref)
          ? state.dietPreferences.filter((p) => p !== pref)
          : [...state.dietPreferences, pref],
      })),

      setWorkoutLocation: (location) => set({ workoutLocation: location }),

      toggleEquipment: (eq) => set((state) => ({
        equipment: state.equipment.includes(eq)
          ? state.equipment.filter((e) => e !== eq)
          : [...state.equipment, eq],
      })),

      completeOnboarding: () => set({ onboardingComplete: true }),

      setCurrentDay: (day) => set({ currentDay: day }),

      toggleMealComplete: (mealId) => set((state) => ({
        completedMeals: {
          ...state.completedMeals,
          [mealId]: !state.completedMeals[mealId],
        },
      })),

      toggleWorkoutComplete: (workoutId) => set((state) => ({
        completedWorkouts: {
          ...state.completedWorkouts,
          [workoutId]: !state.completedWorkouts[workoutId],
        },
      })),

      toggleFavorite: (recipeId) => set((state) => ({
        favoriteRecipes: state.favoriteRecipes.includes(recipeId)
          ? state.favoriteRecipes.filter((id) => id !== recipeId)
          : [...state.favoriteRecipes, recipeId],
      })),

      toggleGroceryItem: (itemId) => set((state) => ({
        groceryChecked: {
          ...state.groceryChecked,
          [itemId]: !state.groceryChecked[itemId],
        },
      })),

      resetStore: () => set(initialState),
    }),
    {
      name: 'fitness-first-storage',
    }
  )
);
