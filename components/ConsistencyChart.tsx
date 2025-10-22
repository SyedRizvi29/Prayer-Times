
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { HabitData } from '../types';

interface ConsistencyChartProps {
    habits: HabitData;
}

const processDataForChart = (habits: HabitData) => {
    const data = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateString = date.toISOString().split('T')[0];
        const dayHabit = habits[dateString] || {};
        const count = Object.values(dayHabit).filter(Boolean).length;
        data.push({
            name: date.toLocaleDateString('en-US', { weekday: 'short' }),
            prayers: count
        });
    }
    return data;
};

export const ConsistencyChart: React.FC<ConsistencyChartProps> = ({ habits }) => {
    const chartData = processDataForChart(habits);

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg text-white">
            <h3 className="text-lg font-semibold mb-4">Last 7 Days Consistency</h3>
            <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer>
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                        <XAxis dataKey="name" stroke="#A0AEC0" fontSize={12} />
                        <YAxis allowDecimals={false} domain={[0, 5]} stroke="#A0AEC0" fontSize={12}/>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }}
                            labelStyle={{ color: '#E2E8F0' }}
                        />
                        <Bar dataKey="prayers" fill="#6366F1" radius={[4, 4, 0, 0]}>
                            {
                                chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.prayers === 5 ? '#48BB78' : '#6366F1'} />
                                ))
                            }
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
