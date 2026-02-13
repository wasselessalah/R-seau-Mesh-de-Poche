'use client';

import React, { useState } from 'react';
import { useMesh } from '@/hooks/useMesh';
import { NetworkStatus } from './NetworkStatus';
import { MessageList } from './MessageList';
import { QuickAlert } from './QuickAlert';
import { MeshTopology } from './MeshTopology';
import { SimulationMode } from './SimulationMode';
import { Send, Terminal } from 'lucide-react';

export const TacticalDashboard: React.FC = () => {
    const { messages, peers, stats, sendMessage, myId } = useMesh();
    const [inputText, setInputText] = useState('');

    const handleSend = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (inputText.trim()) {
            sendMessage(inputText, 'TEXT');
            setInputText('');
        }
    };

    const handleSimulateAlert = (nodeId: string) => {
        sendMessage(`Injected Emergency Signal from Node ${nodeId}`, 'ALERT', 'SECURITY');
    };

    return (
        <div className="min-h-screen bg-background text-foreground p-4 md:p-8 flex flex-col gap-6 max-w-6xl mx-auto">
            {/* Header */}
            <header className="flex justify-between items-center border-b-4 border-alert pb-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter uppercase">Réseau Mesh de Poche</h1>
                    <div className="flex items-center gap-2 text-alert">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-alert opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-alert"></span>
                        </span>
                        <p className="text-xs font-bold uppercase tracking-widest">Emergency Priority Link Active</p>
                    </div>
                </div>
                <div className="hidden md:block text-right">
                    <p className="text-[10px] text-gray-500 uppercase">System Time</p>
                    <p className="text-sm font-mono">{new Date().toLocaleTimeString()}</p>
                </div>
            </header>

            {/* Network Status Grid */}
            <NetworkStatus peerCount={peers.length} stats={stats} myId={myId || undefined} />

            {/* Main Content Split */}
            <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">

                {/* Left Column: Messages & Input */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    <div className="flex-1 overflow-hidden panel-tactical flex flex-col min-h-[400px]">
                        <div className="flex items-center gap-2 mb-4 border-b border-tactical-border pb-2 text-gray-400">
                            <Terminal size={16} />
                            <span className="text-xs uppercase tracking-widest font-bold">Comms Channel Alpha</span>
                        </div>
                        <MessageList messages={messages} />
                    </div>

                    {/* Text Input */}
                    <form onSubmit={handleSend} className="flex gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="ENTER TRANSMISSION..."
                            className="flex-1 bg-tactical-gray border-2 border-tactical-border px-4 py-3 font-mono text-sm uppercase focus:border-info outline-none transition-colors"
                        />
                        <button type="submit" className="btn-tactical flex items-center gap-2">
                            <Send size={18} />
                            SEND
                        </button>
                    </form>
                </div>

                {/* Right Column: Alerts & Topology */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="panel-tactical bg-alert/5 border-alert">
                        <h3 className="text-xs font-bold uppercase text-alert mb-4 tracking-widest border-b border-alert/30 pb-2">Rapid Deployment Alerts</h3>
                        <QuickAlert onSendAlert={(content, aType) => sendMessage(content, 'ALERT', aType)} />
                    </div>

                    <SimulationMode onSimulateAlert={handleSimulateAlert} />

                    <MeshTopology peers={peers} myId={myId || undefined} />

                    <div className="panel-tactical text-[10px] text-gray-500 leading-relaxed font-mono">
                        <p className="mb-2 uppercase text-gray-400 font-bold">Mesh Protocols</p>
                        <p>- WebRTC Data Channels (Encrypted)</p>
                        <p>- Flood-fill Propagation (TTL: 5)</p>
                        <p>- Local Handshake Protocol Active</p>
                    </div>
                </div>

            </main>

            {/* Footer */}
            <footer className="text-[10px] text-gray-600 flex justify-between uppercase tracking-widest border-t border-tactical-border pt-4">
                <span>Offline-First Prototype v0.1.0</span>
                <span>Secure Localcom Unit [DEPLOYED]</span>
            </footer>
        </div>
    );
};
