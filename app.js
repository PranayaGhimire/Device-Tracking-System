const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);
const port = 3000;
const path = require("path");

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname,"public")));

app.get('/', (req, res) => {
  res.render("index");
});

io.on('connection', (socket) => {
  socket.on('send-location', (data) => {
    io.emit('receive-location',{id:socket.id,...data})
  })
  socket.on('disconnect', () => {
    io.emit('user-disconnected', socket.id);
  })
  console.log('a user connected');
},(error) => {
  console.log(error);
});

io.on('disconnect', () => {
  console.log('user disconnected');
},(error) => {
  console.log(error);
})

server.listen(port, () => {
  console.log(`Socket.IO server running at http://localhost:${port}/`);
});
