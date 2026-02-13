'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MeshMessage } from '@/types/mesh';
import { Clock, Share2 } from 'lucide-react';

interface MessageListProps {
    messages: MeshMessage[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
    return (
        <div className="flex flex-col gap-4 overflow-y-auto h-full pr-2 font-mono">
            <AnimatePresence initial={false}>
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: -20, height: 0 }}
                        animate={{ opacity: 1, x: 0, height: 'auto' }}
                        exit={{ opacity: 0, x: 20 }}
                        className={`panel-tactical ${msg.type === 'ALERT' ? 'border-alert bg-alert/5' : 'border-tactical-border'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <span className={`text-xs font-bold uppercase ${msg.type === 'ALERT' ? 'text-alert' : 'text-gray-400'}`}>
                                {msg.type} {msg.alertType && `| ${msg.alertType}`}
                            </span>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                <Clock size={10} />
                                {new Date(msg.timestamp).toLocaleTimeString()}
                            </div>
                        </div>

                        <p className={`text-sm ${msg.type === 'ALERT' ? 'text-alert font-bold' : 'text-foreground'}`}>
                            {msg.content}
                        </p>

                        <div className="mt-3 flex items-center justify-between text-[10px] text-gray-600 border-t border-tactical-border pt-2 uppercase tracking-tighter">
                            <span>Source: {msg.senderName} ({msg.senderId.slice(0, 6)})</span>
                            <div className="flex items-center gap-1">
                                <Share2 size={10} />
                                <span>Hops: {msg.hops.length} | TTL: {msg.ttl}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};
