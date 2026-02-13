import Dexie, { Table } from 'dexie';
import { MeshMessage } from '@/types/mesh';

export class MeshDatabase extends Dexie {
    messages!: Table<MeshMessage>;

    constructor() {
        super('MeshPocheDB');
        this.version(1).stores({
            messages: 'id, senderId, timestamp, type, alertType'
        });
    }

    async saveMessage(msg: MeshMessage) {
        return await this.messages.put(msg);
    }

    async getAllMessages() {
        return await this.messages.orderBy('timestamp').reverse().toArray();
    }

    async clearOldMessages(olderThanDays = 7) {
        const cutoff = Date.now() - (olderThanDays * 24 * 60 * 60 * 1000);
        return await this.messages.where('timestamp').below(cutoff).delete();
    }
}

export const db = new MeshDatabase();
