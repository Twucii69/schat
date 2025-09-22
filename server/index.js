const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('User joined');
  socket.on('new-user-joined', (name)=>{
    
    console.log(name, 'Joined the chat')
    socket.broadcast.emit('user-joined', name);
  })
  socket.on('msge', (msg)=>{
    console.log(msg);
    socket.broadcast.emit('send', msg)
  })
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
