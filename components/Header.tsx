
import React from 'react';

export const Header: React.FC = () => {
    const today = new Date();
    const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <header className="p-4 text-white sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10">
            <h1 className="text-2xl font-bold">Salah Tracker</h1>
            <p className="text-sm text-gray-400">{dateString}</p>
        </header>
    );
};
