
import methodOverride from "method-override"
import express from "express";
import path from "path";
import {fileURLToPath} from "url";
import mongoose from "mongoose";
import {Chat} from "./models/chat.js"

let app = express();
const __filePath = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filePath);
let port = 8080;

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"))

try{
    main()
}catch(err){
    console.log(err);
}

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}

app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.use(methodOverride("_method"))

app.get("/" , (req , res)=>{
    try{
        res.send("your request exepted!")

    }catch(err){
        console.log(err)
    }
})
app.get("/chats" , async(req , res)=>{
    try{
        let chats = await Chat.find();
        res.render("chats", {chats});

    }catch(err){
        console.log(err)
    }
});
app.get("/chats/new" , (req , res)=>{
    try{
        res.render("new")

    }catch(err){
        console.log(err)
    }
})
app.post("/chats/new" , (req , res)=>{
    try{
        let {from , to , msg} = req.body;
        if(from , to , msg){
            let newCht = new Chat({
            from : `${from}`,
            to : `${to}`,
            msg : `${msg}`
            })
            newCht.save()
            res.redirect("/chats")
        }else{
            console.log("please enter the info")
            res.send("please enter the info first!")
        }
    }catch(err){
        console.log(err)
    }
})
app.get("/chats/:id/edit" , async(req , res)=>{
    try{
        let {id} = req.params;
        let chat =await Chat.findById(`${id}`);
        console.log(chat)
        res.render("edit" , {chat})
    }catch(err){
        console.log(err)
    }
})

app.patch("/chats/edit/:id",async (req , res)=>{
    try{
        let {id} = req.params;
        let {newMsg} = req.body;
        let chat = await Chat.findByIdAndUpdate(`${id}` , {$set : {msg : `${newMsg}`}} , {runValidators : true , new : true})
        console.log(chat.msg)
        res.redirect("/chats") 
    }catch(err){
        console.log(err)
    }
})
app.delete("/chats/:id/dlt" , async (req ,res)=>{
    try{
        let {id} = req.params;
        console.log(id);
        await Chat.findByIdAndDelete(`${id}`);
        res.redirect("/chats")
    }catch(err){
        console.log(err)
    }

})

app.listen(port , ()=>{
    console.log(`the server is listening by port ${port}.............`)
});
