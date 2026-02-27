const Player = require("../models/Player");

async function loadOrCreatePlayer(playerId){

let player =
await Player.findOne({playerId});

if(!player){

console.log("Creating new player");

player =
new Player({

playerId:playerId,

farm:{
tiles:createStarterFarm()
}

});

await player.save();

}

player.metadata.lastLogin = new Date();

await player.save();

return player;

}

function createStarterFarm(){

return [

{x:0,y:0},
{x:1,y:0},
{x:0,y:1},
{x:1,y:1}

];

}

module.exports = {

loadOrCreatePlayer

};