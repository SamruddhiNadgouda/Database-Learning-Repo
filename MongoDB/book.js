const mongoose = require('mongoose');

main()
    .then(() =>{
        console.log("Connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        uppercase: true,
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min : 1,
    },
    discount: {
        type: Number,
        default : 0,
    },
    category: {
        type: String,
        enum: ["fiction", "non-fiction"],
    }
});

const Book = mongoose.model("Book", bookSchema);

// let book1 = new Book({
//     title: "Eat that frog",
//     author: "Brian tracy",
//     price: 820,
//     discount: 20,
//     category: "non-fiction",
// });
// book1
//     .save()
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });

Book.findByIdAndUpdate("66bd8e1d774255bbbfced307", 
    {price: 100},
    {runValidators: true}
    )
    .then((res)=>{
        console.log(res);
    })
    .catch((err)=>{
        console.log(err);
    });