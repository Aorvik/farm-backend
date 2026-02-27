require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const mongoose = require("mongoose");

const socketHandler =
require("./socket/socketHandler");

const app = express();

app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
console.log("MongoDB Connected ✅");
})
.catch((err)=>{
console.log("MongoDB Error:",err);
});

const server = http.createServer(app);

const io = new Server(server,{
cors:{origin:"*"}
});

io.on("connection",(socket)=>{

socketHandler(io,socket);

});

const PORT = process.env.PORT || 3000;

server.listen(PORT,()=>{

console.log("Server running on port",PORT);

});

app.get("/",(req,res)=>{

res.send("Farm Backend Running");

});