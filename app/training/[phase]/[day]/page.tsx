'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';

interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: string;
  rest: number;
  weight?: number;
  notes?: string;
  videoUrl?: string;
}

interface SetLog {
  set: number;
  reps: number;
  weight: number;
  completed: boolean;
}

const workoutData: Record<string, Record<string, { name: string; focus: string; duration: string; exercises: Exercise[] }>> = {
  '1': {
    '1': {
      name: 'Full Body Intro',
      focus: 'Movement patterns',
      duration: '35 min',
      exercises: [
        { id: 1, name: 'Goblet Squats', sets: 3, reps: '12', rest: 60, weight: 20, notes: 'Keep chest up' },
        { id: 2, name: 'Push-ups', sets: 3, reps: '10-15', rest: 45, notes: 'Scale as needed' },
        { id: 3, name: 'Dumbbell Rows', sets: 3, reps: '10 each', rest: 45, weight: 15 },
        { id: 4, name: 'Glute Bridges', sets: 3, reps: '15', rest: 30 },
        { id: 5, name: 'Dead Bug', sets: 2, reps: '10 each', rest: 30, notes: 'Core engaged' },
        { id: 6, name: 'Bird Dogs', sets: 2, reps: '8 each', rest: 30 },
      ],
    },
    '2': {
      name: 'Core & Mobility',
      focus: 'Stability',
      duration: '30 min',
      exercises: [
        { id: 1, name: 'Cat-Cow Stretch', sets: 2, reps: '10', rest: 20 },
        { id: 2, name: 'Plank Hold', sets: 3, reps: '30 sec', rest: 45 },
        { id: 3, name: 'Side Plank', sets: 2, reps: '20 sec each', rest: 30 },
        { id: 4, name: 'Hip Circles', sets: 2, reps: '10 each', rest: 20 },
        { id: 5, name: 'Thoracic Rotation', sets: 2, reps: '8 each', rest: 20 },
      ],
    },
    '3': {
      name: 'Upper Body',
      focus: 'Push & Pull',
      duration: '40 min',
      exercises: [
        { id: 1, name: 'Incline Push-ups', sets: 3, reps: '12', rest: 45 },
        { id: 2, name: 'Band Pull-aparts', sets: 3, reps: '15', rest: 30 },
        { id: 3, name: 'Dumbbell Shoulder Press', sets: 3, reps: '10', rest: 60, weight: 12 },
        { id: 4, name: 'Bent Over Rows', sets: 3, reps: '12', rest: 60, weight: 20 },
        { id: 5, name: 'Tricep Dips', sets: 2, reps: '10', rest: 45 },
        { id: 6, name: 'Bicep Curls', sets: 2, reps: '12', rest: 45, weight: 10 },
      ],
    },
    '4': {
      name: 'Lower Body',
      focus: 'Legs & Glutes',
      duration: '40 min',
      exercises: [
        { id: 1, name: 'Romanian Deadlift', sets: 3, reps: '10', rest: 60, weight: 25 },
        { id: 2, name: 'Bulgarian Split Squat', sets: 3, reps: '8 each', rest: 60, weight: 12 },
        { id: 3, name: 'Hip Thrusts', sets: 3, reps: '12', rest: 45, weight: 30 },
        { id: 4, name: 'Calf Raises', sets: 3, reps: '15', rest: 30 },
        { id: 5, name: 'Wall Sit', sets: 2, reps: '30 sec', rest: 45 },
      ],
    },
  },
};

export default function WorkoutDayPage() {
  const params = useParams();
  const router = useRouter();
  const phaseId = params.phase as string;
  const dayId = params.day as string;

  const workout = workoutData[phaseId]?.[dayId] || workoutData['1']['1'];

  const [currentExercise, setCurrentExercise] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [setLogs, setSetLogs] = useState<Record<number, SetLog[]>>({});
  const [showTimer, setShowTimer] = useState(false);

  const exercise = workout.exercises[currentExercise];

  // Rest timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTime > 0) {
      interval = setInterval(() => {
        setRestTime((t) => {
          if (t <= 1) {
            setIsResting(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTime]);

  const startRest = useCallback(() => {
    setRestTime(exercise.rest);
    setIsResting(true);
    setShowTimer(true);
  }, [exercise.rest]);

  const skipRest = () => {
    setIsResting(false);
    setRestTime(0);
    setShowTimer(false);
  };

  const logSet = (exerciseId: number, setNum: number, reps: number, weight: number) => {
    setSetLogs((prev) => ({
      ...prev,
      [exerciseId]: [
        ...(prev[exerciseId] || []).filter((s) => s.set !== setNum),
        { set: setNum, reps, weight, completed: true },
      ],
    }));
    startRest();
  };

  const exerciseLogs = setLogs[exercise.id] || [];
  const completedSets = exerciseLogs.filter((s) => s.completed).length;

  const totalSets = workout.exercises.reduce((acc, e) => acc + e.sets, 0);
  const completedTotalSets = Object.values(setLogs).flat().filter((s) => s.completed).length;
  const progress = (completedTotalSets / totalSets) * 100;

  return (
    <div className="mobile-viewport bg-cream">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-cream/95 backdrop-blur-sm">
        <div className="px-5 pt-6 pb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-card"
            >
              <svg className="w-5 h-5 text-warm-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex-1">
              <p className="text-xs text-warm-text-light">Phase {phaseId} • Day {dayId}</p>
              <h1 className="font-script text-xl italic text-warm-text">{workout.name}</h1>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-warm-text-light mb-1">
              <span>{workout.focus}</span>
              <span>{completedTotalSets}/{totalSets} sets</span>
            </div>
            <div className="progress-bar h-2">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Exercise Navigator */}
      <div className="mb-4">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 px-5">
          {workout.exercises.map((e, i) => {
            const logs = setLogs[e.id] || [];
            const done = logs.filter((s) => s.completed).length >= e.sets;
            return (
              <button
                key={e.id}
                onClick={() => setCurrentExercise(i)}
                className={`flex-shrink-0 w-9 h-9 rounded-full font-medium text-xs transition-all ${
                  i === currentExercise
                    ? 'bg-terracotta text-white scale-110'
                    : done
                    ? 'bg-terracotta-light text-terracotta-dark'
                    : 'bg-white text-warm-text shadow-card'
                }`}
              >
                {done ? '✓' : i + 1}
              </button>
            );
          })}
          {/* Spacer for scroll padding */}
          <div className="flex-shrink-0 w-3" />
        </div>
      </div>

      {/* Current Exercise Card */}
      <div className="px-5 pb-24">
        <motion.div
          key={exercise.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="exercise-card"
        >
          {/* Exercise Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h2 className="text-lg font-semibold text-warm-text">{exercise.name}</h2>
              <p className="text-xs text-warm-text-light">
                {exercise.sets} sets × {exercise.reps}
              </p>
            </div>
          </div>

          {/* Video Thumbnail */}
          <div className="relative bg-gradient-to-br from-cream-dark to-terracotta-light/30 rounded-xl h-32 mb-3 flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <button className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg mb-1 mx-auto">
                <svg className="w-5 h-5 text-terracotta ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <p className="text-xs text-warm-text-light">Watch demo</p>
            </div>
          </div>

          {/* Exercise Tips */}
          {exercise.notes && (
            <div className="bg-terracotta-light/20 rounded-xl p-2.5 mb-3">
              <p className="text-xs text-terracotta-dark">💡 {exercise.notes}</p>
            </div>
          )}

          {/* Set Tracking */}
          <div className="space-y-2">
            <div className="flex items-center text-[10px] text-warm-text-light font-medium pb-1 border-b border-cream-dark">
              <span className="w-8 text-center">SET</span>
              <span className="w-16 text-center">REPS</span>
              <span className="flex-1 text-center">WEIGHT</span>
              <span className="w-9"></span>
            </div>

            {Array.from({ length: exercise.sets }).map((_, setIndex) => {
              const log = exerciseLogs.find((l) => l.set === setIndex + 1);
              const isCompleted = log?.completed;

              return (
                <SetRow
                  key={setIndex}
                  setNum={setIndex + 1}
                  defaultReps={parseInt(exercise.reps) || 10}
                  defaultWeight={exercise.weight || 0}
                  isCompleted={isCompleted}
                  loggedReps={log?.reps}
                  loggedWeight={log?.weight}
                  onComplete={(reps, weight) => logSet(exercise.id, setIndex + 1, reps, weight)}
                />
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setCurrentExercise(Math.max(0, currentExercise - 1))}
              disabled={currentExercise === 0}
              className="flex-1 btn-outline py-2.5 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            {currentExercise < workout.exercises.length - 1 ? (
              <button
                onClick={() => setCurrentExercise(currentExercise + 1)}
                className="flex-1 btn-primary py-2.5 text-sm"
              >
                Next Exercise
              </button>
            ) : (
              <button
                onClick={() => router.push('/training')}
                className="flex-1 btn-primary py-2.5 text-sm"
              >
                Complete
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Rest Timer Overlay */}
      <AnimatePresence>
        {showTimer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={skipRest}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 mx-5 text-center max-w-sm w-full"
            >
              <p className="text-warm-text-light uppercase tracking-wide text-sm mb-2">Rest Time</p>
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full progress-ring-terracotta" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#F5EFE6"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#D4956A"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={339.292}
                    strokeDashoffset={339.292 * (1 - restTime / exercise.rest)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-bold text-warm-text">{restTime}</span>
                </div>
              </div>
              <p className="text-warm-text mb-6">Take a breath, stay focused</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setRestTime((t) => Math.max(0, t - 15))}
                  className="flex-1 btn-outline py-3"
                >
                  -15s
                </button>
                <button
                  onClick={skipRest}
                  className="flex-1 btn-primary py-3"
                >
                  Skip
                </button>
                <button
                  onClick={() => setRestTime((t) => t + 15)}
                  className="flex-1 btn-outline py-3"
                >
                  +15s
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Set Row Component
function SetRow({
  setNum,
  defaultReps,
  defaultWeight,
  isCompleted,
  loggedReps,
  loggedWeight,
  onComplete,
}: {
  setNum: number;
  defaultReps: number;
  defaultWeight: number;
  isCompleted?: boolean;
  loggedReps?: number;
  loggedWeight?: number;
  onComplete: (reps: number, weight: number) => void;
}) {
  const [reps, setReps] = useState(loggedReps || defaultReps);
  const [weight, setWeight] = useState(loggedWeight || defaultWeight);

  return (
    <div className={`flex items-center py-1.5 ${isCompleted ? 'opacity-60' : ''}`}>
      <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-medium ${
        isCompleted ? 'bg-terracotta text-white' : 'bg-cream-dark text-warm-text'
      }`}>
        {isCompleted ? '✓' : setNum}
      </div>

      <input
        type="number"
        value={reps}
        onChange={(e) => setReps(parseInt(e.target.value) || 0)}
        disabled={isCompleted}
        className="w-16 flex-shrink-0 px-2 py-2 bg-cream-dark rounded-lg text-center text-sm text-warm-text font-medium disabled:opacity-60"
      />

      <div className="flex-1 flex items-center gap-1 px-2">
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
          disabled={isCompleted}
          className="w-full px-2 py-2 bg-cream-dark rounded-lg text-center text-sm text-warm-text font-medium disabled:opacity-60"
        />
        <span className="text-[10px] text-warm-text-light flex-shrink-0">kg</span>
      </div>

      <button
        onClick={() => onComplete(reps, weight)}
        disabled={isCompleted}
        className={`w-9 h-9 flex-shrink-0 rounded-full flex items-center justify-center transition-all ${
          isCompleted
            ? 'bg-terracotta text-white'
            : 'bg-terracotta text-white hover:bg-terracotta-dark'
        }`}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </button>
    </div>
  );
}
