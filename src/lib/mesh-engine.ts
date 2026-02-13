import { MeshMessage, MeshStats } from '@/types/mesh';

export class MeshEngine {
    private seenMessageIds: Set<string> = new Set();
    private stats: MeshStats = {
        activePeers: 0,
        messagesSent: 0,
        messagesReceived: 0,
        duplicatesBlocked: 0,
    };

    constructor(
        private myId: string,
        private onMessage: (msg: MeshMessage) => void,
        private broadcast: (msg: MeshMessage) => void
    ) { }

    /**
     * Process an incoming message from the mesh
     */
    public processIncoming(msg: MeshMessage): void {
        // 1. Deduplication
        if (this.seenMessageIds.has(msg.id)) {
            this.stats.duplicatesBlocked++;
            return;
        }

        // 2. Mark as seen
        this.seenMessageIds.add(msg.id);
        this.stats.messagesReceived++;

        // 3. Trigger local callback
        this.onMessage(msg);

        // 4. Propagation logic
        if (msg.ttl > 0 && !msg.hops.includes(this.myId)) {
            const propagateMsg: MeshMessage = {
                ...msg,
                ttl: msg.ttl - 1,
                hops: [...msg.hops, this.myId],
            };

            this.broadcast(propagateMsg);
            this.stats.messagesSent++;
        }
    }

    /**
     * Initiate a new broadcast from this node
     */
    public initiateBroadcast(content: string, type: MeshMessage['type'], alertType?: MeshMessage['alertType']): void {
        const msg: MeshMessage = {
            id: `${this.myId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            senderId: this.myId,
            senderName: 'Local User', // Should be configurable
            timestamp: Date.now(),
            type,
            content,
            alertType,
            ttl: 5, // Max 5 hops for prototype
            hops: [this.myId],
        };

        this.seenMessageIds.add(msg.id);
        this.stats.messagesSent++;
        this.onMessage(msg); // Show locally
        this.broadcast(msg);
    }

    public getStats(): MeshStats {
        return { ...this.stats };
    }

    public setMyId(id: string): void {
        this.myId = id;
    }

    public updatePeerCount(count: number): void {
        this.stats.activePeers = count;
    }
}
