const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extened: true}));
app.use(methodOverride("_method"));

main()
    .then(()=>{
        console.log("Connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

//Index route
app.get("/chats", async (req, res) =>{
    let allChats = await Chat.find();
    res.render("index.ejs", {allChats});
});

//New route
app.get("/chats/new", (req, res) =>{
    // throw new ExpressError(404, "Page not found");
    res.render("new.ejs");
});

//Create route
app.post("/chats", async (req, res, next) =>{
    try{
        let {from, to, message} = req.body;
        let newChat = new Chat({
            from: from,
            to: to,
            message: message,
            created_at: new Date(),
        });

        // newChat
        //     .save()
        //     .then(res =>{
        //         console.log("chat was saved")
        //     })
        //     .catch((err) =>{
        //         console.log(err);
        //     });

        await newChat.save();
        res.redirect("/chats");
    } catch(err){
        next(err);
    }
});

function asyncWrap(fn){
    return function (req, res , next) {
        fn(req, res, next).catch((err) => next(err));
    };
}

//NEW - Show route
app.get("/chats/:id", asyncWrap(async (req, res, next) =>{
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if(!chat){
        next(new ExpressError(500, "Chat not found or deleted"));
    }
    res.render("edit.ejs", { chat });
}));

// app.get("/chats/:id", async (req, res, next) =>{
//     try {
//         let { id } = req.params;
//         let chat = await Chat.findById(id);
//         if(!chat){
//             next(new ExpressError(500, "Chat not found or deleted"));
//         }
//         res.render("edit.ejs", { chat });
//     } catch(err){
//         next(err);
//     }
// });

//Edit route
app.get("/chats/:id/edit", async (req, res) =>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
});

//Update route
app.put("/chats/:id", asyncWrap(async (req, res) =>{
    let {id} = req.params;
    let {message: newMsg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
        id, 
        {message: newMsg}, 
        {runValidators: true, new: true}
    );
    res.redirect("/chats");
}));

//Delete route
app.delete("/chats/:id", async (req, res)=>{
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})

app.get("/", (req, res) =>{
    res.send("root is working!");
});

const handleValidationErr = (err) =>{
    console.log("This was a validation error. Please follow rules");
    console.dir(err.message);
    return err;
}

app.use((err, req, res, next) =>{
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }
    next(err);
})

//Error handling middleware
app.use((err, req, res, next) =>{
    let{ status = 500, message = "Some Error Occurred" } = err;
    res.status(status).send(message);
});

app.listen(8080, () =>{
    console.log("Sever is listening on port 8080");
});