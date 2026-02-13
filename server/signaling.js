const { Server } = require("socket.io");
const http = require("http");

const PORT = process.env.SIGNALING_PORT || 3001;
const server = http.createServer();
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

console.log("📡 Initializing Réseau Mesh Signaling Server...");

const peers = new Map();

io.on("connection", (socket) => {
    console.log(`+ Peer Joined: ${socket.id}`);

    // Register peer
    peers.set(socket.id, { id: socket.id, lastSeen: Date.now() });

    // Notify others about the new peer
    socket.broadcast.emit("peer-joined", { id: socket.id });

    // Send list of active peers to the new peer
    socket.emit("current-peers", Array.from(peers.keys()).filter(id => id !== socket.id));

    // Forward WebRTC signaling messages
    socket.on("signal", ({ to, signal, from }) => {
        console.log(`Forwarding signal from ${from} to ${to}`);
        io.to(to).emit("signal", { from, signal });
    });

    socket.on("disconnect", () => {
        console.log(`- Peer Left: ${socket.id}`);
        peers.delete(socket.id);
        socket.broadcast.emit("peer-left", socket.id);
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Signaling server running on http://0.0.0.0:${PORT}`);
    console.log("Local devices can connect using this device's IP address.");
});
