# 🌐 Réseau Mesh - Tactical Mesh Network Communication

A decentralized, peer-to-peer mesh network communication system built with WebRTC and Next.js. This application enables resilient, offline-capable communication through automatic message routing and network topology visualization.

## 🔗 Quick Access & Documentation

### 🚀 Production & Dev Links
- 🌐 **Tactical Dashboard**: [http://localhost:3000](http://localhost:3000) (or 3001/3002)
- 📡 **Signaling Hub**: [http://localhost:3001](http://localhost:3001)

### 📄 Project Artifacts
- 🏗️ **[Implementation Plan](file:///home/wassel/.gemini/antigravity/brain/18a4d8e2-78d0-4c25-9831-ac7d019078dc/implementation_plan.md)**: Technical architecture and design decisions
- ✅ **[Task Checklist](file:///home/wassel/.gemini/antigravity/brain/18a4d8e2-78d0-4c25-9831-ac7d019078dc/task.md)**: Development progress and verification steps
- 📜 **[Final Walkthrough](file:///home/wassel/.gemini/antigravity/brain/18a4d8e2-78d0-4c25-9831-ac7d019078dc/walkthrough.md)**: Feature overview and verification results

---

## ✨ Features

### Core Capabilities
- **🔗 Decentralized Mesh Networking**: Peer-to-peer connections using WebRTC
- **📡 Message Propagation**: Automatic message routing with TTL (Time To Live) and deduplication
- **🗺️ Network Topology Visualization**: Real-time visual representation of mesh network connections
- **⚡ Quick Alert System**: Send emergency alerts (Medical, Fire, Security, Weather, Custom)
- **💾 Offline Support**: Local storage with IndexedDB (Dexie) and Progressive Web App capabilities
- **🎯 Tactical Dashboard**: Comprehensive UI for network monitoring and communication

### Technical Features
- Message deduplication to prevent flooding
- Hop tracking for message propagation
- Network statistics (active peers, messages sent/received, duplicates blocked)
- Signaling server for WebRTC connection establishment
- Service Worker for offline functionality
- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│           Tactical Dashboard (UI)               │
├─────────────────────────────────────────────────┤
│  Components:                                    │
│  - NetworkStatus    - MessageList               │
│  - MeshTopology     - QuickAlert                │
│  - SimulationMode                               │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│            useMesh Hook (State)                 │
└─────────────────────────────────────────────────┘
                      ↓
┌──────────────────┬──────────────────┬───────────┐
│   MeshEngine     │ WebRTCManager    │  Storage  │
│  (Routing Logic) │ (P2P Connections)│ (Dexie)   │
└──────────────────┴──────────────────┴───────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│         Signaling Server (Socket.IO)            │
└─────────────────────────────────────────────────┘
```

### Key Components

- **MeshEngine**: Handles message routing, deduplication, and propagation
- **WebRTCManager**: Manages peer-to-peer WebRTC connections
- **Storage**: IndexedDB wrapper for persistent offline storage
- **Signaling Server**: WebSocket server for WebRTC signaling

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd reseau-mesh
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Application

#### Development Mode

1. Start the signaling server:
```bash
npm run signaling
```

2. In a separate terminal, start the Next.js development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in multiple browser windows to test mesh networking

#### Production Mode

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
reseau-mesh/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Main page
│   │   └── sw.ts         # Service Worker configuration
│   ├── components/       # React components
│   │   ├── TacticalDashboard.tsx  # Main dashboard
│   │   ├── MeshTopology.tsx       # Network visualization
│   │   ├── NetworkStatus.tsx      # Connection status
│   │   ├── MessageList.tsx        # Message history
│   │   ├── QuickAlert.tsx         # Alert system
│   │   └── SimulationMode.tsx     # Testing mode
│   ├── hooks/
│   │   └── useMesh.ts    # Mesh network state hook
│   ├── lib/
│   │   ├── mesh-engine.ts      # Core routing logic
│   │   ├── webrtc-manager.ts   # WebRTC connection management
│   │   └── storage.ts          # IndexedDB storage
│   └── types/
│       └── mesh.ts       # TypeScript type definitions
├── server/
│   └── signaling.js      # Socket.IO signaling server
└── public/
    ├── manifest.json     # PWA manifest
    └── sw.js             # Service Worker
```

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with webpack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run signaling` | Start WebRTC signaling server |

## 🎮 Usage

### Connecting to the Mesh Network

1. Open the application in multiple browser windows/devices
2. The app will automatically attempt to connect via the signaling server
3. Watch the network topology update as peers connect

### Sending Messages

- Type a message in the message input field
- Messages are automatically propagated through the mesh network
- View message history in the message list

### Sending Alerts

1. Click the alert type button (Medical, Fire, Security, Weather, Custom)
2. Enter alert details
3. Alert will broadcast to all connected peers

### Network Monitoring

- View active peer count and connection status
- Monitor network statistics (messages sent/received, duplicates blocked)
- Visualize network topology in real-time

## 🛠️ Technologies

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Dexie** - IndexedDB wrapper

### Backend
- **Socket.IO** - WebSocket signaling server
- **Node.js** - Runtime

### PWA
- **Serwist** - Service Worker toolkit
- **Web Workers** - Background processing

### Networking
- **WebRTC** - Peer-to-peer connections
- **DataChannels** - Real-time data transfer

## 🌐 How It Works

### Message Flow

1. **Message Creation**: User sends a message with initial TTL
2. **Local Processing**: Message is processed by local MeshEngine
3. **Broadcasting**: Message is sent to all connected peers via WebRTC DataChannels
4. **Propagation**: Each peer receives, deduplicates, and re-broadcasts (if TTL > 0)
5. **Hop Tracking**: Each relay adds its ID to the hop list
6. **TTL Decrement**: TTL decreases with each hop to prevent infinite loops

### Connection Establishment

1. **Signaling**: Peers connect to Socket.IO signaling server
2. **WebRTC Offer/Answer**: ICE candidates are exchanged
3. **DataChannel**: P2P connection is established
4. **Mesh Formation**: Each peer maintains multiple connections

## 🔐 Security Considerations

- Messages are transmitted over WebRTC (encrypted in transit)
- No central server stores messages (decentralized)
- TTL prevents message loops
- Deduplication prevents flooding attacks

## 🚧 Future Enhancements

- [ ] End-to-end message encryption
- [ ] Peer authentication
- [ ] File/media sharing
- [ ] Voice/video calls
- [ ] GPS location sharing
- [ ] Network health metrics
- [ ] Automatic peer discovery (mDNS, Bluetooth)
- [ ] Mobile apps (React Native)

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

Contributions are welcome! Please follow the standard fork-and-pull request workflow.

## 📧 Support

For issues or questions, please open an issue in the repository.
# R-seau-Mesh-de-Poche
