import type { PrayerTimes } from '../types';

// New function to fetch prayer times from Al Adhan API
export const fetchPrayerTimes = async (lat: number, lon: number): Promise<PrayerTimes> => {
  const date = new Date();
  // Format date as DD-MM-YYYY
  const dateString = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
  const method = 2; // ISNA calculation method

  const url = `https://api.aladhan.com/v1/timings/${dateString}?latitude=${lat}&longitude=${lon}&method=${method}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API call failed with status: ${response.status}`);
    }
    const data = await response.json();

    if (data.code === 200 && data.data.timings) {
      // Extract only the required prayer times
      const { Fajr, Dhuhr, Asr, Maghrib, Isha } = data.data.timings;
      return { Fajr, Dhuhr, Asr, Maghrib, Isha };
    } else {
      throw new Error('Invalid data structure from Al Adhan API');
    }
  } catch (error) {
    console.error('Error fetching prayer times from Al Adhan API:', error);
    // Fallback data in case of API error
    return {
      Fajr: '04:30',
      Dhuhr: '12:30',
      Asr: '16:00',
      Maghrib: '18:45',
      Isha: '20:15',
    };
  }
};
