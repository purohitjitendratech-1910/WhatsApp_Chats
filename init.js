import {Chat} from "./models/chat.js";
import mongoose from "mongoose"

try{
    main()
    console.log("connected successfully!")
}catch(err){
    console.log(err)
}

async function main (){
    mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}

// const chats = await Chat.insertMany([
//     {
//         from : "tom",
//         to : "jerry",
//         msg : "I'll kill you soon!",
//         timeDate : new Date()
//     },
//     {
//         from : "jerry",
//         to : "tom",
//         msg : "Can't even in your dream!",
//         timeDate : new Date()
//     },
//     {
//         from : "tom",
//         to : "jerry",
//         msg : "you have over confident.",
//         timeDate : new Date()
//     },
//     {
//         from : "jerry",
//         to : "tom",
//         msg : "Let's cheak who have!",
//         timeDate : new Date()
//     }
// ]); 

console.log(chats)
