'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, Goal, Duration, Calories, DietPreference, WorkoutLocation, Equipment } from '@/lib/store';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Pill from '@/components/ui/Pill';

const TOTAL_STEPS = 8;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    name, setName,
    goal, setGoal,
    duration, setDuration,
    calories, setCalories,
    dietPreferences, toggleDietPreference,
    workoutLocation, setWorkoutLocation,
    equipment, toggleEquipment,
    completeOnboarding,
  } = useStore();

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) {
      if (step === 6) {
        // Start "generating" animation
        setStep(7);
        setIsGenerating(true);
        setTimeout(() => {
          completeOnboarding();
          router.push('/plan');
        }, 3000);
      } else {
        setStep(step + 1);
      }
    }
  };

  const handleBack = () => {
    if (step > 0 && !isGenerating) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0: return true; // Welcome
      case 1: return name.trim().length > 0;
      case 2: return goal !== null;
      case 3: return duration !== null;
      case 4: return calories !== null;
      case 5: return true; // Diet preferences optional
      case 6: return workoutLocation !== null;
      default: return true;
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <WelcomeStep />;
      case 1:
        return <NameStep name={name} setName={setName} />;
      case 2:
        return <GoalStep goal={goal} setGoal={setGoal} />;
      case 3:
        return <DurationStep duration={duration} setDuration={setDuration} />;
      case 4:
        return <CaloriesStep calories={calories} setCalories={setCalories} />;
      case 5:
        return <DietStep preferences={dietPreferences} togglePreference={toggleDietPreference} />;
      case 6:
        return <WorkoutStep location={workoutLocation} setLocation={setWorkoutLocation} equipment={equipment} toggleEquipment={toggleEquipment} />;
      case 7:
        return <GeneratingStep name={name} />;
      default:
        return null;
    }
  };

  return (
    <div className="mobile-viewport bg-white flex flex-col">
      {/* Progress bar */}
      {step < 7 && (
        <div className="px-6 pt-6">
          <div className="h-1 bg-surface rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary-light"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted">
            <span>Step {step + 1} of {TOTAL_STEPS}</span>
            {step > 0 && (
              <button onClick={handleBack} className="text-primary font-semibold">
                Back
              </button>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col px-6 py-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={step}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CTA Button */}
      {step < 7 && (
        <div className="px-6 pb-8 safe-bottom">
          <Button
            onClick={handleNext}
            fullWidth
            size="lg"
            disabled={!canProceed()}
          >
            {step === 0 ? "Let's Go" : step === 6 ? 'Generate My Plan' : 'Continue'}
          </Button>
        </div>
      )}
    </div>
  );
}

// Step Components
function WelcomeStep() {
  return (
    <div className="flex-1 flex flex-col justify-center text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-glow">
          <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </motion.div>

      <h1 className="headline-xl mb-4">
        YOUR TRANSFORMATION<br />
        <span className="gradient-text">STARTS NOW</span>
      </h1>
      <p className="text-muted text-lg">
        Let&apos;s build a plan that fits your life, your goals, and your schedule.
      </p>
    </div>
  );
}

function NameStep({ name, setName }: { name: string; setName: (n: string) => void }) {
  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">What should we call you?</h1>
      <p className="text-muted mb-8">We&apos;ll use this to personalize your experience.</p>

      <Input
        value={name}
        onChange={setName}
        placeholder="Enter your name"
        size="xl"
        autoFocus
      />
    </div>
  );
}

function GoalStep({ goal, setGoal }: { goal: Goal | null; setGoal: (g: Goal) => void }) {
  const goals: { id: Goal; label: string; icon: string; desc: string }[] = [
    { id: 'fat-loss', label: 'Fat Loss', icon: '🔥', desc: 'Burn fat and get lean' },
    { id: 'build-strength', label: 'Build Strength', icon: '💪', desc: 'Gain muscle and power' },
    { id: 'glow-up', label: 'Glow Up', icon: '✨', desc: 'Total transformation' },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">What&apos;s your main goal?</h1>
      <p className="text-muted mb-8">We&apos;ll tailor your plan to help you achieve it.</p>

      <div className="space-y-4">
        {goals.map((g) => (
          <Card
            key={g.id}
            onClick={() => setGoal(g.id)}
            selected={goal === g.id}
            padding="lg"
            className="flex items-center gap-4"
          >
            <span className="text-3xl">{g.icon}</span>
            <div>
              <h3 className="font-display font-bold text-lg">{g.label}</h3>
              <p className="text-sm text-muted">{g.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DurationStep({ duration, setDuration }: { duration: Duration | null; setDuration: (d: Duration) => void }) {
  const durations: Duration[] = [4, 8, 12];

  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">How long do you want to commit?</h1>
      <p className="text-muted mb-8">Longer commitments = better results.</p>

      <div className="grid grid-cols-3 gap-2">
        {durations.map((d) => (
          <Pill
            key={d}
            selected={duration === d}
            onClick={() => setDuration(d)}
            size="md"
            className="text-center whitespace-nowrap"
          >
            {d}<br />weeks
          </Pill>
        ))}
      </div>

      <div className="mt-8 p-4 bg-accent/10 rounded-xl">
        <p className="text-sm text-center">
          <span className="font-semibold text-accent">Pro tip:</span> 8+ weeks gives you time to build lasting habits.
        </p>
      </div>
    </div>
  );
}

function CaloriesStep({ calories, setCalories }: { calories: Calories | null; setCalories: (c: Calories) => void }) {
  const calorieOptions: Calories[] = [1400, 1600, 1900, 2200];

  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">What&apos;s your daily calorie target?</h1>
      <p className="text-muted mb-8">We&apos;ll build your meal plan around this.</p>

      <div className="grid grid-cols-2 gap-3">
        {calorieOptions.map((c) => (
          <Card
            key={c}
            onClick={() => setCalories(c)}
            selected={calories === c}
            padding="lg"
            className="text-center"
          >
            <span className="font-display font-bold text-2xl">{c}</span>
            <span className="text-muted text-sm block">calories</span>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-surface rounded-xl">
        <p className="text-sm text-muted text-center">
          Not sure? We recommend <span className="font-semibold text-surface-dark">1600</span> for most goals.
        </p>
      </div>
    </div>
  );
}

function DietStep({ preferences, togglePreference }: { preferences: DietPreference[]; togglePreference: (p: DietPreference) => void }) {
  const diets: { id: DietPreference; label: string; icon: string }[] = [
    { id: 'plant-based', label: 'Plant-based', icon: '🥬' },
    { id: 'eggs-ok', label: 'Eggs OK', icon: '🥚' },
    { id: 'dairy-ok', label: 'Dairy OK', icon: '🧀' },
    { id: 'no-restrictions', label: 'No restrictions', icon: '🍽️' },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">Any diet preferences?</h1>
      <p className="text-muted mb-8">Select all that apply.</p>

      <div className="grid grid-cols-2 gap-3">
        {diets.map((d) => (
          <Card
            key={d.id}
            onClick={() => togglePreference(d.id)}
            selected={preferences.includes(d.id)}
            padding="md"
            className="text-center"
          >
            <span className="text-2xl block mb-1">{d.icon}</span>
            <span className="font-semibold text-sm">{d.label}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

function WorkoutStep({
  location,
  setLocation,
  equipment,
  toggleEquipment,
}: {
  location: WorkoutLocation | null;
  setLocation: (l: WorkoutLocation) => void;
  equipment: Equipment[];
  toggleEquipment: (e: Equipment) => void;
}) {
  const locations: { id: WorkoutLocation; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'gym', label: 'Gym', icon: '🏋️' },
    { id: 'both', label: 'Both', icon: '🔄' },
  ];

  const equipmentList: { id: Equipment; label: string }[] = [
    { id: 'dumbbells', label: 'Dumbbells' },
    { id: 'bands', label: 'Resistance Bands' },
    { id: 'kettlebell', label: 'Kettlebell' },
    { id: 'pullup-bar', label: 'Pull-up Bar' },
    { id: 'bench', label: 'Bench' },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <h1 className="headline-lg mb-2">Where do you work out?</h1>
      <p className="text-muted mb-6">We&apos;ll customize exercises for your setup.</p>

      <div className="flex gap-3 mb-8">
        {locations.map((l) => (
          <Card
            key={l.id}
            onClick={() => setLocation(l.id)}
            selected={location === l.id}
            padding="md"
            className="flex-1 text-center"
          >
            <span className="text-2xl block mb-1">{l.icon}</span>
            <span className="font-semibold text-sm">{l.label}</span>
          </Card>
        ))}
      </div>

      {location && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="font-display font-semibold text-sm uppercase text-muted mb-3">
            Available Equipment
          </h2>
          <div className="flex flex-wrap gap-2">
            {equipmentList.map((eq) => (
              <Pill
                key={eq.id}
                selected={equipment.includes(eq.id)}
                onClick={() => toggleEquipment(eq.id)}
                variant="outline"
                size="sm"
              >
                {eq.label}
              </Pill>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function GeneratingStep({ name }: { name: string }) {
  const messages = [
    'Analyzing your goals...',
    'Building your meal plan...',
    'Designing your workouts...',
    'Almost there...',
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useState(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 800);
    return () => clearInterval(interval);
  });

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-20 h-20 rounded-full border-4 border-surface border-t-primary mb-8"
      />

      <h1 className="headline-lg mb-4">
        Creating your plan, {name || 'champ'}...
      </h1>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-muted text-lg"
        >
          {messages[messageIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
