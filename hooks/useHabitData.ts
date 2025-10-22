
import { useState, useEffect, useCallback } from 'react';
import { getTodayDateString } from '../utils/dateUtils';
import type { HabitData, PrayerName } from '../types';

const STORAGE_KEY = 'salahHabitTrackerData';

export const useHabitData = () => {
  const [habits, setHabits] = useState<HabitData>(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      return storedData ? JSON.parse(storedData) : {};
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [habits]);

  const logPrayer = useCallback((prayerName: PrayerName, completed: boolean, date: string = getTodayDateString()) => {
    setHabits(prevHabits => {
      const newHabits = { ...prevHabits };
      if (!newHabits[date]) {
        newHabits[date] = {};
      }
      const newDateHabits = { ...newHabits[date] };
      newDateHabits[prayerName] = completed;
      newHabits[date] = newDateHabits;
      return newHabits;
    });
  }, []);

  return { habits, logPrayer };
};
