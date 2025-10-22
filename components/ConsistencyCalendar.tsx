
import React, { useState } from 'react';
import type { HabitData } from '../types';
import { PRAYER_NAMES } from '../types';

interface ConsistencyCalendarProps {
    habits: HabitData;
}

export const ConsistencyCalendar: React.FC<ConsistencyCalendarProps> = ({ habits }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const monthName = currentDate.toLocaleString('default', { month: 'long' });
    const year = currentDate.getFullYear();
    
    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + offset);
            return newDate;
        });
    };

    const renderPrayerDots = (dateString: string) => {
        const dayHabit = habits[dateString] || {};
        return (
            <div className="flex justify-center space-x-1 mt-1">
                {PRAYER_NAMES.map(prayer => (
                    <div
                        key={prayer}
                        className={`w-1.5 h-1.5 rounded-full ${dayHabit[prayer] ? 'bg-green-400' : 'bg-gray-600'}`}
                        title={prayer}
                    ></div>
                ))}
            </div>
        );
    };

    const calendarDays = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="p-1"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dateString = date.toISOString().split('T')[0];
        const isToday = dateString === new Date().toISOString().split('T')[0];
        
        const completedCount = Object.values(habits[dateString] || {}).filter(Boolean).length;
        let bgColor = 'bg-gray-700/50';
        if (completedCount > 0 && completedCount < 5) bgColor = 'bg-yellow-800/40';
        if (completedCount === 5) bgColor = 'bg-green-800/50';

        calendarDays.push(
            <div key={day} className={`p-1.5 rounded-lg text-center ${bgColor}`}>
                <div className={`w-7 h-7 flex items-center justify-center mx-auto rounded-full text-xs font-medium ${isToday ? 'bg-indigo-500 text-white' : 'text-gray-300'}`}>
                    {day}
                </div>
                {renderPrayerDots(dateString)}
            </div>
        );
    }

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg text-white">
            <div className="flex justify-between items-center mb-4">
                 <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-700 transition">&lt;</button>
                <h3 className="text-lg font-semibold">{monthName} {year}</h3>
                 <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-700 transition">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-2 text-xs text-center text-gray-400 mb-2">
                <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
                {calendarDays}
            </div>
        </div>
    );
};
