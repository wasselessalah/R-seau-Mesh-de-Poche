import { useEffect, useState, useCallback, useRef } from 'react';
import { WebRTCManager } from '@/lib/webrtc-manager';
import { MeshEngine } from '@/lib/mesh-engine';
import { MeshMessage, MeshStats, PeerInfo } from '@/types/mesh';
import { db } from '@/lib/storage';

const SIGNALING_URL = process.env.NEXT_PUBLIC_SIGNALING_URL || 'http://localhost:3001';

export const useMesh = () => {
    const [messages, setMessages] = useState<MeshMessage[]>([]);
    const [peers, setPeers] = useState<string[]>([]);
    const [stats, setStats] = useState<MeshStats | null>(null);
    const [myId, setMyId] = useState<string | null>(null);
    const engineRef = useRef<MeshEngine | null>(null);
    const managerRef = useRef<WebRTCManager | null>(null);

    // Sync with DB on mount
    useEffect(() => {
        db.getAllMessages().then(setMessages);
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // 1. Setup mesh engine first (so it's ready for manager callbacks)
        const engine = new MeshEngine(
            'connecting...', // Temporary ID
            (msg) => {
                setMessages(prev => [msg, ...prev].slice(0, 100)); // Keep last 100 for UI
                db.saveMessage(msg);
                setStats(engine.getStats());
            },
            (msg) => managerRef.current?.broadcast(msg)
        );
        engineRef.current = engine;

        // 2. Setup local peer manager
        const manager = new WebRTCManager(
            SIGNALING_URL,
            (msg) => engine.processIncoming(msg),
            (peers) => setPeers(peers)
        );
        managerRef.current = manager;

        // Wait for socket connection to get actual ID and update engine
        const checkId = setInterval(() => {
            const id = manager.getMyId();
            if (id) {
                setMyId(id);
                // Update engine with actual ID
                engine.setMyId(id);
                clearInterval(checkId);
            }
        }, 500);

        return () => {
            clearInterval(checkId);
        };
    }, []);

    const sendMessage = useCallback((content: string, type: MeshMessage['type'] = 'TEXT', alertType?: MeshMessage['alertType']) => {
        if (engineRef.current) {
            engineRef.current.initiateBroadcast(content, type, alertType);
        }
    }, []);

    return {
        messages,
        peers,
        stats,
        sendMessage,
        myId
    };
};
