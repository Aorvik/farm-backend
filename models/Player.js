const mongoose = require("mongoose");

const PlayerSchema = new mongoose.Schema({

playerId:{
type:String,
required:true,
unique:true
},

profile:{
name:{type:String,default:"Farmer"},
level:{type:Number,default:1},
xp:{type:Number,default:0}
},

economy:{
coins:{type:Number,default:100}
},

inventory:{
items:{
type:Map,
of:Number,
default:{}
}
},

farm:{
tiles:[{
x:Number,
y:Number,
cropType:String,
plantedAt:Number,
growthTime:Number
}]
},

metadata:{
createdAt:{
type:Date,
default:Date.now
},

lastLogin:{
type:Date,
default:Date.now
}
}

});

module.exports =
mongoose.model("Player",PlayerSchema);