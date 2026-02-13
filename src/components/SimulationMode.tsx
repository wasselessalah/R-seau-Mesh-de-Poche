'use client';

import React, { useState } from 'react';
import { Play, Square, Plus, Trash2, Zap } from 'lucide-react';

interface SimulationModeProps {
    onSimulateAlert: (nodeId: string) => void;
}

export const SimulationMode: React.FC<SimulationModeProps> = ({ onSimulateAlert }) => {
    const [nodes, setNodes] = useState<{ id: string; name: string }[]>([]);
    const [isSimulating, setIsSimulating] = useState(false);

    const addNode = () => {
        const id = `virt-${Math.random().toString(36).substr(2, 5)}`;
        setNodes([...nodes, { id, name: `Node ${nodes.length + 1}` }]);
    };

    const removeNode = (id: string) => {
        setNodes(nodes.filter(n => n.id !== id));
    };

    return (
        <div className="panel-tactical border-info bg-info/5">
            <div className="flex justify-between items-center mb-4 border-b border-info/30 pb-2">
                <h3 className="text-xs font-bold uppercase text-info tracking-widest">Mesh Simulation Lab</h3>
                <div className="flex gap-2">
                    {!isSimulating ? (
                        <button onClick={() => setIsSimulating(true)} className="text-success hover:bg-success/20 p-1">
                            <Play size={16} />
                        </button>
                    ) : (
                        <button onClick={() => setIsSimulating(false)} className="text-alert hover:bg-alert/20 p-1">
                            <Square size={16} />
                        </button>
                    )}
                </div>
            </div>

            <div className="space-y-4">
                <button
                    onClick={addNode}
                    className="w-full btn-tactical border-dashed border-info/50 text-info hover:bg-info/10 py-2 text-xs flex items-center justify-center gap-2"
                >
                    <Plus size={14} /> Add Virtual Node
                </button>

                <div className="max-h-[150px] overflow-y-auto space-y-2 pr-1">
                    {nodes.map((node) => (
                        <div key={node.id} className="flex items-center justify-between bg-black/40 p-2 border border-tactical-border text-[10px] font-mono">
                            <span className="text-info">{node.name} ({node.id})</span>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => onSimulateAlert(node.id)}
                                    className="text-warning hover:scale-110 transition-transform"
                                    title="Inject Signal from this node"
                                >
                                    <Zap size={12} />
                                </button>
                                <button
                                    onClick={() => removeNode(node.id)}
                                    className="text-gray-500 hover:text-alert"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {nodes.length === 0 && (
                        <p className="text-center text-[10px] text-gray-600 italic">No virtual nodes deployed</p>
                    )}
                </div>

                {isSimulating && (
                    <div className="text-[9px] text-info/70 animate-pulse border-t border-info/20 pt-2">
                        SIMULATION ACTIVE: INTERCEPTING LOCAL HANDSHAKES...
                    </div>
                )}
            </div>
        </div>
    );
};
