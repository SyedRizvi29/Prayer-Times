import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { PrayerTimesCard } from './components/PrayerTimesCard';
import { HabitTracker } from './components/HabitTracker';
import { ConsistencyChart } from './components/ConsistencyChart';
import { ConsistencyCalendar } from './components/ConsistencyCalendar';
import { BottomNav } from './components/BottomNav';
import { ReminderSettings } from './components/ReminderSettings';
import { StreakCounter } from './components/StreakCounter';
import { useHabitData } from './hooks/useHabitData';
import { useReminderSettings } from './hooks/useReminderSettings';
import { fetchPrayerTimes } from './services/geminiService';
import type { PrayerTimes } from './types';
import { PRAYER_NAMES } from './types';
import { getTodayDateString } from './utils/dateUtils';
import { calculateStreak } from './utils/habitUtils';

type View = 'today' | 'stats' | 'reminders';

const App: React.FC = () => {
    const [view, setView] = useState<View>('today');
    const [prayerTimes, setPrayerTimes] = useState<PrayerTimes>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { habits, logPrayer } = useHabitData();
    const { settings: reminderSettings, updateReminderSetting } = useReminderSettings();
    const notificationTimeouts = useRef<Record<string, number>>({});

    useEffect(() => {
        const getPrayerTimesForPosition = (position: GeolocationPosition) => {
            const { latitude, longitude } = position.coords;
            setLoading(true);
            setError(null);
            fetchPrayerTimes(latitude, longitude)
                .then(data => {
                    setPrayerTimes(data);
                })
                .catch(err => {
                    console.error(err);
                    setError('Failed to fetch prayer times. Using fallback data.');
                    setPrayerTimes({ Fajr: '04:30', Dhuhr: '12:30', Asr: '16:00', Maghrib: '18:45', Isha: '20:15' });
                })
                .finally(() => {
                    setLoading(false);
                });
        };

        const handleGeoError = (geoError: GeolocationPositionError) => {
            console.error("Geolocation error:", geoError);
            setError(`Location error: ${geoError.message}. Using default times.`);
            fetchPrayerTimes(40.7128, -74.0060) // Default to NYC
                 .then(setPrayerTimes)
                 .finally(() => setLoading(false));
        };
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(getPrayerTimesForPosition, handleGeoError);
        } else {
            setError("Geolocation is not supported. Using default times.");
             fetchPrayerTimes(40.7128, -74.0060) // Default to NYC
                 .then(setPrayerTimes)
                 .finally(() => setLoading(false));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
    // Effect for scheduling notifications
    useEffect(() => {
        // Clear previous timeouts on re-render to prevent stale notifications
        Object.values(notificationTimeouts.current).forEach(clearTimeout);
        notificationTimeouts.current = {};

        if (Notification.permission !== 'granted' || Object.keys(prayerTimes).length === 0) {
            return;
        }

        const now = new Date();

        PRAYER_NAMES.forEach(prayer => {
            const setting = reminderSettings[prayer];
            const timeStr = prayerTimes[prayer];

            if (setting?.enabled && timeStr) {
                const [hours, minutes] = timeStr.split(':').map(Number);
                
                let prayerDateTime = new Date();
                prayerDateTime.setHours(hours, minutes, 0, 0);

                // Calculate the notification time for today
                const initialNotificationTime = new Date(prayerDateTime.getTime() - (setting.minutesBefore * 60 * 1000));

                // If the notification time for today has already passed, schedule it for tomorrow
                if (initialNotificationTime < now) {
                    prayerDateTime.setDate(prayerDateTime.getDate() + 1);
                }
                
                // Recalculate notification time for the correct day (today or tomorrow)
                const finalNotificationTime = new Date(prayerDateTime.getTime() - (setting.minutesBefore * 60 * 1000));

                // Ensure it's still in the future before setting the timeout
                if (finalNotificationTime > now) {
                    const delay = finalNotificationTime.getTime() - now.getTime();
                    
                    const timeoutId = setTimeout(() => {
                        try {
                             new Notification('Salah Reminder', {
                                body: setting.minutesBefore > 0 
                                    ? `${prayer} is in ${setting.minutesBefore} minutes at ${timeStr}.`
                                    : `It's time for ${prayer} at ${timeStr}.`,
                                // icon: '/favicon.ico' // Optional: if you have an icon
                            });
                        } catch (e) {
                            console.error('Error showing notification:', e);
                        }
                    }, delay);

                    notificationTimeouts.current[prayer] = timeoutId as unknown as number;
                }
            }
        });

        // Cleanup function to clear all timeouts when the component unmounts or dependencies change
        return () => {
            Object.values(notificationTimeouts.current).forEach(clearTimeout);
        };
    }, [prayerTimes, reminderSettings]);

    const todayDateString = getTodayDateString();
    const habitsForToday = habits[todayDateString] || {};
    const streak = calculateStreak(habits);
    
    const renderView = () => {
        switch (view) {
            case 'today':
                return (
                    <>
                        <PrayerTimesCard times={prayerTimes} loading={loading} />
                        <HabitTracker habitsForToday={habitsForToday} onTogglePrayer={(prayer, completed) => logPrayer(prayer, completed, todayDateString)} />
                    </>
                );
            case 'stats':
                return (
                    <>
                        <StreakCounter streak={streak} />
                        <ConsistencyChart habits={habits} />
                        <ConsistencyCalendar habits={habits} />
                    </>
                );
            case 'reminders':
                return <ReminderSettings settings={reminderSettings} onUpdateSetting={updateReminderSetting} />;
            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-900 min-h-screen text-white font-sans">
            <div className="max-w-md mx-auto pb-20">
                <Header />
                <main className="p-4 space-y-6">
                    {error && <div className="p-3 mb-4 text-sm bg-red-900 text-red-200 rounded-lg shadow-md">{error}</div>}
                    {renderView()}
                </main>
                <BottomNav currentView={view} onViewChange={setView} />
            </div>
        </div>
    );
};

export default App;
