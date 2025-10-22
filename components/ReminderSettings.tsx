import React, { useState } from 'react';
// FIX: Aliased the imported `ReminderSettings` type to `ReminderSettingsType` to avoid a name collision with the component.
import type { ReminderSettings as ReminderSettingsType, PrayerName } from '../types';
import { PRAYER_NAMES } from '../types';

interface ReminderSettingsProps {
    // FIX: Used the aliased type `ReminderSettingsType`.
    settings: ReminderSettingsType;
    onUpdateSetting: (prayer: PrayerName, setting: { enabled?: boolean; minutesBefore?: number }) => void;
}

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => (
    <button
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 ${enabled ? 'bg-indigo-600' : 'bg-gray-600'}`}
        role="switch"
        aria-checked={enabled}
    >
        <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
        />
    </button>
);


export const ReminderSettings: React.FC<ReminderSettingsProps> = ({ settings, onUpdateSetting }) => {
    const [permission, setPermission] = useState(Notification.permission);

    const handleRequestPermission = async () => {
        if ('Notification' in window) {
            const result = await Notification.requestPermission();
            setPermission(result);
            return result;
        }
        return 'denied';
    };

    const handleToggleChange = async (prayer: PrayerName, isEnabled: boolean) => {
        if (isEnabled && permission !== 'granted') {
            const result = await handleRequestPermission();
            if (result === 'granted') {
                onUpdateSetting(prayer, { enabled: true });
            }
        } else {
            onUpdateSetting(prayer, { enabled: isEnabled });
        }
    };
    
    const reminderOptions = [0, 5, 10, 15, 20, 30];

    return (
        <div className="p-4 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Prayer Reminders</h2>
            {permission === 'denied' && (
                <div className="p-3 mb-4 text-sm bg-yellow-900 text-yellow-200 rounded-lg">
                    Notification permissions are denied. Please enable them in your browser settings to receive reminders.
                </div>
            )}
             {permission === 'default' && (
                <div className="p-3 mb-4 text-sm bg-blue-900 text-blue-200 rounded-lg">
                    Enable notifications to get prayer reminders. You'll be prompted when you turn on the first reminder.
                </div>
            )}
            <div className="space-y-4">
                {PRAYER_NAMES.map(prayer => {
                    const currentSetting = settings[prayer] || { enabled: false, minutesBefore: 10 };
                    return (
                        <div key={prayer} className="flex justify-between items-center p-3 bg-gray-700 rounded-md">
                            <span className="font-medium text-lg text-gray-200">{prayer}</span>
                            <div className="flex items-center space-x-4">
                               <select
                                    value={currentSetting.minutesBefore}
                                    onChange={(e) => onUpdateSetting(prayer, { minutesBefore: Number(e.target.value) })}
                                    disabled={!currentSetting.enabled}
                                    className="bg-gray-600 border border-gray-500 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-1.5 disabled:opacity-50"
                                >
                                    {reminderOptions.map(min => (
                                        <option key={min} value={min}>{min === 0 ? 'At time' : `${min} min before`}</option>
                                    ))}
                                </select>
                                <ToggleSwitch
                                    enabled={currentSetting.enabled}
                                    onChange={(isEnabled) => handleToggleChange(prayer, isEnabled)}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
