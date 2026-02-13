'use client';

import React from 'react';
import { LucideIcon, AlertTriangle, Flame, Shield, Activity, HelpCircle } from 'lucide-react';
import { AlertType } from '@/types/mesh';

interface QuickAlertProps {
    onSendAlert: (content: string, alertType: AlertType) => void;
}

const ALERT_TYPES: { type: AlertType; icon: LucideIcon; color: string; label: string }[] = [
    { type: 'MEDICAL', icon: Activity, color: 'text-red-500', label: 'Medical' },
    { type: 'FIRE', icon: Flame, color: 'text-orange-500', label: 'Fire' },
    { type: 'SECURITY', icon: Shield, color: 'text-blue-500', label: 'Security' },
    { type: 'WEATHER', icon: AlertTriangle, color: 'text-yellow-500', label: 'Weather' },
    { type: 'CUSTOM', icon: HelpCircle, color: 'text-gray-400', label: 'Other/SOS' },
];

export const QuickAlert: React.FC<QuickAlertProps> = ({ onSendAlert }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {ALERT_TYPES.map((alert) => (
                <button
                    key={alert.type}
                    onClick={() => onSendAlert(`${alert.label} Alert Broadcast`, alert.type)}
                    className="btn-emergency flex flex-col items-center justify-center p-4 gap-2 min-h-[120px]"
                >
                    <alert.icon size={32} />
                    <span className="text-xs">{alert.label}</span>
                </button>
            ))}
        </div>
    );
};
