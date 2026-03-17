import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import http from 'http';
import { connectDB } from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
export const io = new Server(server, {
  cors: { origin: '*' },
});

// Store online users
export const userSocketMap = {};

// Socket connection logic
io.on('connection', (socket) => {
  const userId = socket.handshake.query.userId;
  console.log('User Connected:', userId);

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  // Emit online users to all connected clients
  io.emit('getOnlineUsers', Object.keys(userSocketMap));

  // Handle Typing Indicators
  socket.on('typing', ({ receiverId }) => {
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('typing', { senderId: userId });
    }
  });

  socket.on('stopTyping', ({ receiverId }) => {
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('stopTyping', { senderId: userId });
    }
  });

  // Handle message reactions
  socket.on('reactToMessage', async ({ messageId, reaction, receiverId }) => {
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('messageReaction', { messageId, reaction });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User Disconnected:', userId);
    delete userSocketMap[userId];
    io.emit('getOnlineUsers', Object.keys(userSocketMap));
  });
});

// Middleware
app.use(express.json({ limit: '4mb' }));
app.use(cors());

// Health check route
app.get('/api/status', (req, res) => {
  res.send('Server is live');
});

// Routes
app.use('/api/auth', userRouter);
app.use('/api/messages', messageRouter);

// Start server
const startServer = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log('Server is running on PORT:', PORT);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
};

startServer();
