export type AlertType = 'MEDICAL' | 'FIRE' | 'SECURITY' | 'WEATHER' | 'CUSTOM';

export type MessageType = 'TEXT' | 'ALERT' | 'SYSTEM';

export interface MeshMessage {
    id: string;
    senderId: string;
    senderName: string;
    timestamp: number;
    type: MessageType;
    content: string;
    alertType?: AlertType;
    ttl: number;
    hops: string[]; // List of peer IDs this message has passed through
}

export interface PeerInfo {
    id: string;
    name: string;
    status: 'ONLINE' | 'OFFLINE';
    lastSeen: number;
}

export interface MeshStats {
    activePeers: number;
    messagesSent: number;
    messagesReceived: number;
    duplicatesBlocked: number;
}
