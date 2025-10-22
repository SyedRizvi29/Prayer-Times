import type { HabitData } from '../types';
import { PRAYER_NAMES } from '../types';

const areAllPrayersCompleted = (habitLog: HabitData[string] | undefined): boolean => {
    if (!habitLog) return false;
    return PRAYER_NAMES.every(prayer => habitLog[prayer] === true);
};

export const calculateStreak = (habits: HabitData): number => {
    let streak = 0;
    let currentDate = new Date();

    // If today's prayers aren't all logged yet, start checking from yesterday.
    const todayString = currentDate.toISOString().split('T')[0];
    if (!areAllPrayersCompleted(habits[todayString])) {
        currentDate.setDate(currentDate.getDate() - 1);
    }
    
    // Loop backwards from the starting date
    // eslint-disable-next-line no-constant-condition
    while (true) {
        const dateString = currentDate.toISOString().split('T')[0];
        if (areAllPrayersCompleted(habits[dateString])) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break; // Streak is broken
        }
    }

    return streak;
};
