const mongoose = require('mongoose');

main()
    .then(() =>{
        console.log("Connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("User", userSchema);

// const user1 = new User({
//     name: "Samu",
//     email: "samruddhinadgouda29@gmail.com",
//     age: 21,
// });
// user1.save();

// const user2 = new User({
//     name: "Veda",
//     email: "vedantikawagh4@gmail.com",
//     age: 21,
// });
// user2
//     .save()
//     .then((res) =>{
//         console.log(res);
//     })
//     .catch((err) =>{
//         console.log(err);
//     });

// User.find({age: {$gte: 54}})
//     .then((res) =>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });

// User.updateOne({name: "Samu"}, {age: 34})
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

User.deleteOne({name: "Samu"}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});