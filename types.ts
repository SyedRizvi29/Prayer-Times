
export const PRAYER_NAMES = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

export type PrayerName = typeof PRAYER_NAMES[number];

export type PrayerTimes = Partial<Record<PrayerName, string>>;

export type HabitLog = Partial<Record<PrayerName, boolean>>;

// Key is date string 'YYYY-MM-DD'
export type HabitData = Record<string, HabitLog>;

export type ReminderSetting = {
  enabled: boolean;
  minutesBefore: number;
};

export type ReminderSettings = Partial<Record<PrayerName, ReminderSetting>>;
