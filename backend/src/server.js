const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: Date.now() }));

io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);
  socket.on('joinLobby', (data) => {
    console.log('joinLobby', data);
    socket.join(data.lobbyId);
    io.to(data.lobbyId).emit('playerJoined', { id: socket.id });
  });
  socket.on('disconnect', () => {
    console.log('Socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
