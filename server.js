require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const mongoose = require("mongoose");


const worldManager = require("./worldManager");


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

io.on("connection",(socket)=>{

console.log("Player connected:",socket.id);


// Assign world
const worldId =
worldManager.assignWorld(socket.id);


// Join socket room
socket.join(worldId);


// Send world info to player
socket.emit("joinedWorld",{

worldId : worldId

});


// Old welcome message
socket.emit("welcome","Hello from server 👨‍🌾");


// Listen client message
socket.on("hello",(data)=>{

console.log("Client says:",data);

});


// Disconnect
socket.on("disconnect",()=>{

console.log("Player disconnected:",socket.id);

worldManager.removePlayer(socket.id);

});

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {

  console.log("Server running on port", PORT);

});