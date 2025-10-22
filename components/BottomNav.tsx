
import React from 'react';
import { CalendarIcon } from './icons/CalendarIcon';
import { ChartIcon } from './icons/ChartIcon';
import { BellIcon } from './icons/BellIcon';

type View = 'today' | 'stats' | 'reminders';

interface BottomNavProps {
    currentView: View;
    onViewChange: (view: View) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
    const navItems = [
        { id: 'today', label: 'Today', icon: CalendarIcon },
        { id: 'stats', label: 'Stats', icon: ChartIcon },
        { id: 'reminders', label: 'Reminders', icon: BellIcon },
    ] as const;

    return (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-gray-800/80 backdrop-blur-sm border-t border-gray-700">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => {
                    const isActive = currentView === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            <item.icon className="w-6 h-6 mb-1" />
                            <span className="text-xs font-medium">{item.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};
