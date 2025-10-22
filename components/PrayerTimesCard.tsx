
import React from 'react';
import type { PrayerTimes, PrayerName } from '../types';
import { PRAYER_NAMES } from '../types';

interface PrayerTimesCardProps {
    times: PrayerTimes;
    loading: boolean;
}

const prayerIcons: Record<PrayerName, string> = {
    Fajr: '🌅',
    Dhuhr: '☀️',
    Asr: '🌇',
    Maghrib: '🌆',
    Isha: '🌙',
};

const getNextPrayer = (times: PrayerTimes): PrayerName | null => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    for (const prayer of PRAYER_NAMES) {
        const timeStr = times[prayer];
        if (timeStr) {
            const [hours, minutes] = timeStr.split(':').map(Number);
            const prayerTime = hours * 60 + minutes;
            if (prayerTime > currentTime) {
                return prayer;
            }
        }
    }
    return 'Fajr'; // If all prayers for today are done, next is Fajr tomorrow
};

export const PrayerTimesCard: React.FC<PrayerTimesCardProps> = ({ times, loading }) => {
    const nextPrayer = !loading && Object.keys(times).length > 0 ? getNextPrayer(times) : null;

    if (loading) {
        return (
            <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
                <h2 className="text-xl font-semibold text-white mb-4">Today's Prayer Times</h2>
                <div className="space-y-3 animate-pulse">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-gray-700 rounded-md">
                            <div className="h-5 bg-gray-600 rounded w-1/4"></div>
                            <div className="h-5 bg-gray-600 rounded w-1/4"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Today's Prayer Times</h2>
            <div className="space-y-2">
                {PRAYER_NAMES.map(prayer => (
                    <div key={prayer} className={`flex justify-between items-center p-3 rounded-md transition-colors duration-300 ${nextPrayer === prayer ? 'bg-indigo-600 shadow-md' : 'bg-gray-700'}`}>
                        <div className="flex items-center space-x-3">
                            <span className="text-lg">{prayerIcons[prayer]}</span>
                            <span className={`font-medium ${nextPrayer === prayer ? 'text-white' : 'text-gray-200'}`}>{prayer}</span>
                        </div>
                        <span className={`font-mono text-lg ${nextPrayer === prayer ? 'text-white font-semibold' : 'text-gray-300'}`}>
                            {times[prayer] || '--:--'}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
