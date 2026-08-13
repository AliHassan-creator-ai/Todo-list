const mongoose = require("mongoose");   
const user = require("./user");
const Schema = mongoose.Schema; 

const TaskSchema = new Schema({
    title: {
        type: String, 
        required: true 
    },
    description: {
        type: String,
        required: true  
    },
    createdAt: {
        type: Date,
        default: Date.now 
    },
    deadline: {
        type: Date,
        required: true 
    },
    owner : {
        type : Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
}); 

module.exports = mongoose.model("Task", TaskSchema);