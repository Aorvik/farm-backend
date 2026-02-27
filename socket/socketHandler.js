const { loadOrCreatePlayer } =
require("../services/playerService");

const worldManager =
require("../worldManager");


module.exports =
async function socketHandler(io,socket){

console.log("Player connected:",socket.id);


// Assign world
const worldId =
worldManager.assignWorld(socket.id);


// Join room
socket.join(worldId);


// Send world info
socket.emit("joinedWorld",{

worldId:worldId

});


socket.emit(
"welcome",
"Hello from server 👨‍🌾"
);


// Listen hello
socket.on("hello",(data)=>{

console.log("Client says:",data);

});


// Permanent Player ID
const playerId =
socket.handshake.auth.playerId;

if(!playerId){

console.log("No playerId provided");

socket.disconnect();

return;

}


let player;

try{

player =
await loadOrCreatePlayer(playerId);

}catch(err){

console.log(
"Player load error:",
err
);

socket.disconnect();

return;

}


console.log(
"Loaded Player:",
playerId
);


socket.emit(
"playerData",
player
);


// Disconnect
socket.on(
"disconnect",
()=>{

console.log(
"Player disconnected:",
socket.id
);

worldManager
.removePlayer(socket.id);

});

};