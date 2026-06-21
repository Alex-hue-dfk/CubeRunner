const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: "*" }
});

const players = {};

io.on('connection', (socket) => {
  console.log(`Игрок подключился: ${socket.id}`);
  players[socket.id] = { x: 0, y: 0, z: 0 };

  socket.on('playerMove', (position) => {
    players[socket.id] = position;
    io.emit('updatePlayers', players);
  });

  socket.on('disconnect', () => {
    console.log(`Игрок отключился: ${socket.id}`);
    delete players[socket.id];
    io.emit('updatePlayers', players);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
});