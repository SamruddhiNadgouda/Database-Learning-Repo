const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
    .then(()=>{
        console.log("Connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}
let chats = [
    {
       from: "samu",
        to: "janni",
        message: "Hope you are doing great",
        created_at: new Date() 
    },
    {
        from: "veda",
        to: "sanje",
        message: "Send me samruddhi aai's phone number.",
        created_at: new Date()
    },
    {
        from: "samu",
        to: "pushkar",
        message: "How's your day?",
        created_at: new Date()
    },
    {
        from: "anuja",
        to: "john",
        message: "Leave me alone",
        created_at: new Date()
    },
    {
        from: "hrishi",
        to: "vedika",
        message: "I'm coming to home today.",
        created_at: new Date()
    },
];

Chat.insertMany(chats);