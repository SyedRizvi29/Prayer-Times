import React from 'react';
import { FireIcon } from './icons/FireIcon';

interface StreakCounterProps {
    streak: number;
}

export const StreakCounter: React.FC<StreakCounterProps> = ({ streak }) => {
    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg flex items-center space-x-4">
            <div className="flex-shrink-0">
                <FireIcon className={`w-12 h-12 transition-colors ${streak > 0 ? 'text-orange-500' : 'text-gray-600'}`} />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-400">Current Streak</p>
                <div className="flex items-baseline space-x-2">
                    <p className={`text-4xl font-bold ${streak > 0 ? 'text-white' : 'text-gray-500'}`}>{streak}</p>
                    <p className="text-lg text-gray-300">day{streak !== 1 ? 's' : ''}</p>
                </div>
                 <p className="text-xs text-gray-500">Consecutive days with all prayers logged.</p>
            </div>
        </div>
    );
};
