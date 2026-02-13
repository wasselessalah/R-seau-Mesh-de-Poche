'use client';

import React from 'react';
import { Wifi, Users, Activity, ShieldCheck } from 'lucide-react';
import { MeshStats } from '@/types/mesh';

interface NetworkStatusProps {
    peerCount: number;
    stats: MeshStats | null;
    myId?: string;
}

export const NetworkStatus: React.FC<NetworkStatusProps> = ({ peerCount, stats, myId }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="panel-tactical flex items-center gap-4">
                <Wifi className="text-success" size={24} />
                <div>
                    <p className="text-[10px] text-gray-500 uppercase">Status</p>
                    <p className="text-sm font-bold uppercase">Active</p>
                </div>
            </div>

            <div className="panel-tactical flex items-center gap-4">
                <Users className="text-info" size={24} />
                <div>
                    <p className="text-[10px] text-gray-500 uppercase">Peers</p>
                    <p className="text-sm font-bold uppercase">{peerCount} Devices</p>
                </div>
            </div>

            <div className="panel-tactical flex items-center gap-4">
                <Activity className="text-alert" size={24} />
                <div>
                    <p className="text-[10px] text-gray-500 uppercase">Traffic</p>
                    <p className="text-sm font-bold uppercase">{stats?.messagesReceived || 0} Packets</p>
                </div>
            </div>

            <div className="panel-tactical flex items-center gap-4">
                <ShieldCheck className="text-gray-400" size={24} />
                <div>
                    <p className="text-[10px] text-gray-500 uppercase">Local ID</p>
                    <p className="text-[10px] font-mono whitespace-nowrap overflow-hidden text-ellipsis w-24">
                        {myId || 'Handshaking...'}
                    </p>
                </div>
            </div>
        </div>
    );
};
