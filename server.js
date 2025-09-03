// Socket.io chat server
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

let users = [];

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // New user join
  socket.on("join", (username) => {
    users.push({ id: socket.id, name: username });
    io.emit("userList", users);
    console.log("👤 User joined:", username);
  });

  // Message send
  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });

  // Disconnect
  socket.on("disconnect", () => {
    users = users.filter((u) => u.id !== socket.id);
    io.emit("userList", users);
    console.log("❌ User disconnected:", socket.id);
  });
});

server.listen(4000, () => {
  console.log("🚀 Socket.io server running on http://localhost:4000");
});
