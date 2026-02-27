const worlds = {};

const MAX_PLAYERS = 8;


// Assign player to a world
function assignWorld(socketId){

    // Try existing worlds first
    for(const worldId in worlds){

        if(worlds[worldId].players.length < MAX_PLAYERS){

            worlds[worldId].players.push(socketId);

            console.log("Joined existing world:",worldId);

            return worldId;
        }
    }

    // Create new world
    const newWorldId = "world_" + Date.now();

    worlds[newWorldId] = {

        players : [socketId]

    };

    console.log("Created new world:",newWorldId);

    return newWorldId;
}


// Remove player when disconnect
function removePlayer(socketId){

    for(const worldId in worlds){

        const world = worlds[worldId];

        const index = world.players.indexOf(socketId);

        if(index !== -1){

            world.players.splice(index,1);

            console.log("Removed from world:",worldId);

            if(world.players.length === 0){

                delete worlds[worldId];

                console.log("World destroyed:",worldId);
            }

            break; // stop after found
        }
    }
}

module.exports = {

assignWorld,
removePlayer,
worlds

};