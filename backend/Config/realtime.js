const { Server } = require('socket.io');
const { userFromToken } = require('../Middlewares/access');
const Conversation = require('../Models/Conversation');

let io = null;
/** One room per user, so every open tab of that user receives the event. */
const room = (userId) => `user:${userId}`;

function onlineUsers() {
    const ids = [...io.sockets.sockets.values()].map((socket) => socket.data.userId);
    return [...new Set(ids)].map((userId) => ({ userId }));
}

function attach(httpServer, origin) {
    io = new Server(httpServer, { cors: { origin, methods: ['GET', 'POST'], credentials: true } });

    // The user id comes from the verified token, never from the browser.
    io.use(async (socket, next) => {
        const user = await userFromToken(`Bearer ${socket.handshake.auth?.token}`);
        if (!user) return next(new Error('unauthorized'));
        socket.data.userId = user.id;
        return next();
    });

    io.on('connection', (socket) => {
        const { userId } = socket.data;
        socket.join(room(userId));
        io.emit('getUsers', onlineUsers());
        socket.on('addUser', () => socket.emit('getUsers', onlineUsers()));

        socket.on('sendMessage', async ({ receiverId, text } = {}) => {
            if (typeof receiverId !== 'string' || typeof text !== 'string') return;
            const talking = await Conversation.exists({ members: { $all: [userId, receiverId] } }).catch(() => null);
            if (talking) notify(receiverId, 'getMessage', { senderId: userId, text: text.slice(0, 5000) });
        });

        socket.on('disconnect', () => io.emit('getUsers', onlineUsers()));
    });
    return io;
}

/** Does nothing when no socket server is running, as in tests. */
function notify(userId, event, payload) {
    io?.to(room(String(userId))).emit(event, payload);
}

module.exports = { attach, notify };
