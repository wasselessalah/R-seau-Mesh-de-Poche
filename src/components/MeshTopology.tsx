'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MeshTopologyProps {
    peers: string[];
    myId?: string;
}

export const MeshTopology: React.FC<MeshTopologyProps> = ({ peers, myId }) => {
    // Simple circular layout for nodes
    const radius = 100;
    const centerX = 150;
    const centerY = 150;

    const nodes = [
        { id: myId || 'me', x: centerX, y: centerY, label: 'YOU' },
        ...peers.map((peer, _) => {
            const angle = (_ / peers.length) * 2 * Math.PI;
            return {
                id: peer,
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle),
                label: peer.slice(0, 4)
            };
        })
    ];

    return (
        <div className="panel-tactical h-[300px] relative overflow-hidden bg-black/40">
            <div className="absolute top-2 left-2 text-[10px] text-gray-500 uppercase flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                Live Topology Scan
            </div>

            <svg width="100%" height="100%" viewBox="0 0 300 300">
                {/* Connections */}
                {nodes.slice(1).map((node, i) => (
                    <motion.line
                        key={`line-${node.id}`}
                        x1={nodes[0].x}
                        y1={nodes[0].y}
                        x2={node.x}
                        y2={node.y}
                        stroke="rgba(0, 191, 255, 0.2)"
                        strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                    />
                ))}

                {/* Nodes */}
                {nodes.map((node) => (
                    <g key={node.id}>
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r={node.id === (myId || 'me') ? 12 : 8}
                            fill={node.id === (myId || 'me') ? '#FF4500' : '#404040'}
                            stroke="#FFFFFF"
                            strokeWidth="1"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            whileHover={{ scale: 1.2 }}
                        />
                        <text
                            x={node.x}
                            y={node.y + 20}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="8"
                            className="font-mono uppercase font-bold"
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>
        </div>
    );
};
