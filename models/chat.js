import mongoose from "mongoose";


let {Schema} = mongoose;

const chatSchema = Schema({
    from : {
        type : String,
        required : true
    },
    to : {
        type : String,
        required : true
    },
    msg : {
        type : String,
        maxLength : 50
    },
    timeDate : {
        type : Date,
        default : Date(),
        required : true
    }
});

let Chat = mongoose.model("Chat" , chatSchema)

export {Chat}