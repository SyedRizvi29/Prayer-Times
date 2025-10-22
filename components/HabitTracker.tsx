
import React from 'react';
import type { PrayerName, HabitLog } from '../types';
import { PRAYER_NAMES } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface HabitTrackerProps {
    habitsForToday: HabitLog;
    onTogglePrayer: (prayer: PrayerName, completed: boolean) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({ habitsForToday, onTogglePrayer }) => {
    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Log Your Prayers</h2>
            <div className="space-y-2">
                {PRAYER_NAMES.map(prayer => {
                    const isCompleted = habitsForToday[prayer] || false;
                    return (
                        <button
                            key={prayer}
                            onClick={() => onTogglePrayer(prayer, !isCompleted)}
                            className={`w-full flex justify-between items-center p-4 rounded-md text-left transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isCompleted ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}`}
                        >
                            <span className="font-medium text-lg">{prayer}</span>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${isCompleted ? 'bg-white border-white' : 'border-gray-500'}`}>
                                {isCompleted && <CheckIcon className="w-5 h-5 text-green-600" />}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
