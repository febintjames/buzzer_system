/**
 * ============================================
 *   QUIZ BUZZER WEB APP - SERVER
 *   Simple Version (No Leaderboard)
 * ============================================
 * 
 * A real-time quiz buzzer system using Socket.IO
 * - 5 contestants use their smartphones as buzzers
 * - Host display shows who buzzed first with names
 * - Automatic lockout after first buzz
 * 
 * Usage:
 *   1. Run: node server.js
 *   2. Open host display on computer: http://localhost:3000/display
 *   3. Open contestant pages on phones: http://<your-ip>:3000/buzzer/1
 */

const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const path = require('path');
const os = require('os');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// ==================== STATE ====================
let isLocked = false;
let winner = null;
let contestants = {};
let buzzHistory = [];

// ==================== STATIC FILES ====================
app.use(express.static(path.join(__dirname, 'public')));
app.use('/qr-codes', express.static(path.join(__dirname, 'qr-codes')));

// ==================== ROUTES ====================

// Host display page
app.get('/display', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'display.html'));
});

// Contestant buzzer page
app.get('/buzzer/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (id >= 1 && id <= 5) {
        res.sendFile(path.join(__dirname, 'public', 'buzzer.html'));
    } else {
        res.status(400).send('Invalid contestant ID. Use 1-5.');
    }
});

// Home page with links
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API to get server IP
app.get('/api/ip', (req, res) => {
    const ip = getLocalIP();
    res.json({ ip, port: 3000 });
});

// ==================== SOCKET.IO ====================

io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Register as contestant
    socket.on('register-contestant', (data) => {
        const { id, name } = data;
        contestants[id] = {
            socketId: socket.id,
            name: name || `Contestant ${id}`,
            connected: true,
            hasFocus: true
        };
        console.log(`👤 Contestant ${id} registered: ${contestants[id].name}`);

        // Broadcast updated contestant list
        io.emit('contestants-update', contestants);

        // Send current state to new contestant
        socket.emit('system-state', { isLocked, winner });
    });

    // Register as display
    socket.on('register-display', () => {
        console.log(`📺 Display registered: ${socket.id}`);
        socket.emit('system-state', { isLocked, winner, contestants, buzzHistory });
    });

    // Handle buzz
    socket.on('buzz', (data) => {
        const { id, name } = data;

        if (isLocked) {
            socket.emit('buzz-rejected', { reason: 'System is locked' });
            return;
        }

        // First buzz wins!
        isLocked = true;
        winner = {
            id,
            name: name || `Contestant ${id}`,
            time: new Date().toLocaleTimeString()
        };

        buzzHistory.unshift(winner);
        if (buzzHistory.length > 5) buzzHistory.pop(); // Keep last 5

        console.log(`🏆 WINNER: Contestant ${id} (${winner.name})`);

        // Notify everyone
        io.emit('buzz-winner', winner);
        io.emit('system-state', { isLocked, winner });
    });

    // Handle reset (for next question)
    socket.on('reset', () => {
        console.log('🔄 System reset');
        isLocked = false;
        winner = null;

        io.emit('system-reset');
        io.emit('system-state', { isLocked, winner });
    });

    // Handle focus change (Anti-Cheat)
    socket.on('focus-change', (data) => {
        const { id, hasFocus } = data;
        if (contestants[id]) {
            contestants[id].hasFocus = hasFocus;
            io.emit('contestants-update', contestants);
            if (!hasFocus) console.log(`⚠️ Contestant ${id} left the app!`);
        }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        console.log(`❌ Client disconnected: ${socket.id}`);

        // Find and mark contestant as disconnected
        for (const id in contestants) {
            if (contestants[id].socketId === socket.id) {
                contestants[id].connected = false;
                io.emit('contestants-update', contestants);
                break;
            }
        }
    });
});

// ==================== HELPER FUNCTIONS ====================

function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

// ==================== START SERVER ====================

const PORT = 3000;
httpServer.listen(PORT, '0.0.0.0', () => {
    const ip = getLocalIP();
    console.log('\n========================================');
    console.log('   🎯 QUIZ BUZZER SERVER STARTED');
    console.log('========================================\n');
    console.log(`📺 Host Display: http://${ip}:${PORT}/display`);
    console.log(`📱 Contestant 1: http://${ip}:${PORT}/buzzer/1`);
    console.log(`📱 Contestant 2: http://${ip}:${PORT}/buzzer/2`);
    console.log(`📱 Contestant 3: http://${ip}:${PORT}/buzzer/3`);
    console.log(`📱 Contestant 4: http://${ip}:${PORT}/buzzer/4`);
    console.log(`📱 Contestant 5: http://${ip}:${PORT}/buzzer/5`);
    console.log(`\n📋 QR Codes: http://${ip}:${PORT}/qr-codes/`);
    console.log('\n========================================\n');
});
