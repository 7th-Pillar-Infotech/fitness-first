'use client';

import { motion } from 'framer-motion';

interface DaySelectorProps {
  days: string[];
  currentDay: number;
  onSelectDay: (index: number) => void;
}

export default function DaySelector({ days, currentDay, onSelectDay }: DaySelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar py-1 px-1 -mx-1">
      {days.map((day, index) => {
        const isActive = index === currentDay;
        const dayAbbrev = day.slice(0, 3);

        return (
          <button
            key={day}
            onClick={() => onSelectDay(index)}
            className="relative flex-shrink-0"
          >
            <div
              className={`
                px-4 py-3 rounded-xl transition-colors
                ${isActive ? 'text-white' : 'text-muted hover:bg-surface'}
              `}
            >
              <span className="text-xs font-medium block">{dayAbbrev}</span>
              <span className="text-lg font-display font-bold">{index + 1}</span>
            </div>
            {isActive && (
              <motion.div
                layoutId="day-selector"
                className="absolute inset-0 bg-primary rounded-xl -z-10"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
