import { io, Socket } from 'socket.io-client';
import { MeshMessage } from '@/types/mesh';

interface SignalingMessage {
    type: 'offer' | 'answer' | 'candidate';
    sdp?: string;
    candidate?: RTCIceCandidateInit;
}

export class WebRTCManager {
    private socket: Socket;
    private peers: Map<string, RTCPeerConnection> = new Map();
    private dataChannels: Map<string, RTCDataChannel> = new Map();
    private iceServers: RTCIceServer[] = [
        { urls: 'stun:stun.l.google.com:19302' }, // Only for NAT traversal if needed, normally local IP works
    ];

    constructor(
        private signalingUrl: string,
        private onMessageReceived: (msg: MeshMessage) => void,
        private onPeerListUpdate: (peers: string[]) => void
    ) {
        this.socket = io(signalingUrl);
        this.setupSignaling();
    }

    private setupSignaling() {
        this.socket.on('connect', () => {
            console.log('Connected to signaling server:', this.socket.id);
        });

        this.socket.on('current-peers', (peerIds: string[]) => {
            console.log('Current peers:', peerIds);
            peerIds.forEach(id => this.connectToPeer(id));
            this.onPeerListUpdate(Array.from(this.peers.keys()));
        });

        this.socket.on('peer-joined', ({ id }) => {
            console.log('Peer joined:', id);
            this.connectToPeer(id);
            this.onPeerListUpdate(Array.from(this.peers.keys()));
        });

        this.socket.on('peer-left', (id) => {
            console.log('Peer left:', id);
            this.closeConnection(id);
            this.onPeerListUpdate(Array.from(this.peers.keys()));
        });

        this.socket.on('signal', async ({ from, signal }: { from: string; signal: SignalingMessage }) => {
            await this.handleSignal(from, signal);
        });
    }

    private async connectToPeer(peerId: string) {
        if (this.peers.has(peerId)) return;

        const pc = new RTCPeerConnection({ iceServers: this.iceServers });
        this.peers.set(peerId, pc);

        const dc = pc.createDataChannel('mesh-data');
        this.setupDataChannel(peerId, dc);

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                this.socket.emit('signal', { to: peerId, from: this.socket.id, signal: { type: 'candidate', candidate: event.candidate } });
            }
        };

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        this.socket.emit('signal', { to: peerId, from: this.socket.id, signal: { type: 'offer', sdp: offer.sdp } });
    }

    private async handleSignal(from: string, signal: SignalingMessage) {
        let pc = this.peers.get(from);

        if (!pc) {
            pc = new RTCPeerConnection({ iceServers: this.iceServers });
            this.peers.set(from, pc);

            pc.onicecandidate = (event) => {
                if (event.candidate) {
                    this.socket.emit('signal', { to: from, from: this.socket.id, signal: { type: 'candidate', candidate: event.candidate } });
                }
            };

            pc.ondatachannel = (event) => {
                this.setupDataChannel(from, event.channel);
            };
        }

        if (signal.type === 'offer' && signal.sdp) {
            await pc.setRemoteDescription(new RTCSessionDescription({ type: 'offer', sdp: signal.sdp }));
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            this.socket.emit('signal', { to: from, from: this.socket.id, signal: { type: 'answer', sdp: answer.sdp } });
        } else if (signal.type === 'answer' && signal.sdp) {
            await pc.setRemoteDescription(new RTCSessionDescription({ type: 'answer', sdp: signal.sdp }));
        } else if (signal.type === 'candidate' && signal.candidate) {
            await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
        }
    }

    private setupDataChannel(peerId: string, dc: RTCDataChannel) {
        this.dataChannels.set(peerId, dc);

        dc.onopen = () => {
            console.log(`Data channel open with ${peerId}`);
            this.onPeerListUpdate(Array.from(this.dataChannels.keys()));
        };
        dc.onclose = () => {
            console.log(`Data channel closed with ${peerId}`);
            this.dataChannels.delete(peerId);
            this.onPeerListUpdate(Array.from(this.dataChannels.keys()));
        };
        dc.onmessage = (event) => {
            try {
                if (!event.data) return;
                const msg = JSON.parse(event.data) as MeshMessage;
                this.onMessageReceived(msg);
            } catch (err) {
                console.error('Failed to parse mesh message:', err, event.data);
            }
        };
    }

    public broadcast(msg: MeshMessage) {
        const data = JSON.stringify(msg);
        this.dataChannels.forEach((dc) => {
            if (dc.readyState === 'open') {
                dc.send(data);
            }
        });
    }

    private closeConnection(peerId: string) {
        const pc = this.peers.get(peerId);
        if (pc) pc.close();
        this.peers.delete(peerId);
        this.dataChannels.delete(peerId);
    }

    public getMyId(): string | null {
        return this.socket.id || null;
    }
}
