
import { useState, useEffect, useCallback } from 'react';
import type { ReminderSettings, ReminderSetting, PrayerName } from '../types';
import { PRAYER_NAMES } from '../types';

const STORAGE_KEY = 'salahReminderSettings';

const getDefaultSettings = (): ReminderSettings => {
    const settings: ReminderSettings = {};
    PRAYER_NAMES.forEach(p => {
        settings[p] = { enabled: false, minutesBefore: 10 };
    });
    return settings;
};


export const useReminderSettings = () => {
  const [settings, setSettings] = useState<ReminderSettings>(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      const parsedData = storedData ? JSON.parse(storedData) : {};
      // Merge with defaults to ensure all prayers are present
      return { ...getDefaultSettings(), ...parsedData };
    } catch (error) {
      console.error('Error reading reminder settings from localStorage', error);
      return getDefaultSettings();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Error writing reminder settings to localStorage', error);
    }
  }, [settings]);

  const updateReminderSetting = useCallback((prayerName: PrayerName, newSetting: Partial<ReminderSetting>) => {
    setSettings(prevSettings => {
      const currentSetting = prevSettings[prayerName] || { enabled: false, minutesBefore: 10 };
      return {
          ...prevSettings,
          [prayerName]: { ...currentSetting, ...newSetting },
      };
    });
  }, []);

  return { settings, updateReminderSetting };
};
