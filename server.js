require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const mongoose = require("mongoose");

const app = express();

app.use(cors());


mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected ✅");
})
.catch((err) => {
  console.log("MongoDB Error:", err);
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// When player connects
io.on("connection", (socket) => {

  console.log("Player connected:", socket.id);

  // Send message to client
  socket.emit("welcome", "Hello from server 👨‍🌾");

  // Listen for message from client
  socket.on("hello", (data) => {
    console.log("Client says:", data);
  });

  socket.on("disconnect", () => {
    console.log("Player disconnected:", socket.id);
  });

});

const PORT = 3000;

server.listen(PORT, () => {

  console.log("Server running on port", PORT);

});