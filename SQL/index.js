const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));



// Create the connection to database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: 'SamuN@29'
});

//New data inserting
// let q = "INSERT INTO user(id, email, password, username) VALUES ?";
// let users = [
//     ["101", "samruddhinadgouda29@gmail.com", "SamuN@29", "Samruddhi"],
//     ["102", "nikhilpawar29@gmail.com", "NickP@29", "Nikhil"],
//     ["103", "vedantikawagh4@gmail.com", "VedaW@04", "Vedantika"],
// ];


// try{
//     connection.query(q, [users], (err, results) =>{
//         if(err) throw err;
//         console.log(results);
//     });
// }catch(err){
//     console.log(err);
// }

// connection.end();

let getRandomUser = () => {
  return [
    faker.datatype.uuid(),
    faker.internet.email(),
    faker.internet.password(),
    faker.internet.userName(),
  ];
};

// let q = "INSERT INTO user(id, email, password, username) VALUES ?";

// let data = [];
// for(let i=1; i<=100; i++){
//     data.push(getRandomUser());
// }
// console.log(getRandomUser());

// try{
//     connection.query(q, [data], (err, results) =>{
//         if (err) throw err;
//         console.log(results);
//     });
// }catch(err){
//     console.log(err);
// }

// connection.end();

//Home route
app.get("/", (req, res) =>{
    let q = `select count(*) from user`;
    try{
        connection.query(q, (err, results) =>{
            if (err) throw err;
            let count = results[0]["count(*)"];
            res.render("home.ejs", { count });
        });
    }catch(err){
        console.log(err);
        res.send("some error in database!");
    }  
});

//Show route
app.get("/users", (req, res) =>{
    let q = `SELECT * FROM user`;
     try{
        connection.query(q, (err, results) =>{
            if (err) throw err;
            // console.log(results);
            res.render("users.ejs", { results });
        });
    }catch(err){
        console.log(err);
        res.send("some error in database!");
    }
});

//Edit route
app.get("/users/:id/edit", (req, res) =>{
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, results) =>{
            if (err) throw err;
            let user = results[0];
            res.render("edit.ejs", { user });
        });
    }catch(err){
        console.log(err);
        res.send("some error in database!");
    }
});

//Update route
app.patch("/users/:id", (req, res) =>{
    let { id } = req.params;
    let {password: formPass, username: newUsername} = req.body;
    let q = `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, results) =>{
            if (err) throw err;
            let user = results[0];
            if(formPass != user.password){
                res.send("Wrong Password");
            } else{
                let q2 = `UPDATE user SET username= '${newUsername}' WHERE id= '${id}'`;
                connection.query(q2, (err, results) =>{
                    if(err) throw err;
                    res.redirect("/users");
                });
            };
        });
    }catch(err){
        console.log(err);
        res.send("some error in database!");
    }
});

//Create new user route
app.get("/users/new", (req, res) =>{
    res.render("new.ejs");
});
app.post("/users/new", (req, res) =>{
    let { username, email, password } = req.body;
    let id = uuidv4();
    //Query to Insert New User
    let q = `INSERT INTO user (id, email, password, username) VALUES ('${id}','${username}','${email}','${password}') `;

    try {
      connection.query(q, (err, result) => {
        if (err) throw err;
        console.log("added new user");
        res.redirect("/users");
      });
    } catch (err) {
      res.send("some error occurred");
    }
});
app.listen("8080", () =>{
    console.log("Server is listening to port 8080");
});