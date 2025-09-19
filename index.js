const express = require("express");

const app = express()

app.use(express.json()); 


app.get("/", (req, res) => {
    res.send({ status: "Healthy" });
});

app.get("/todos", (req, res) => {
    return res.json(todos);
})
app.get("/users", (req, res) => {
    return res.json(users);
})
app.get("/users/:id", (req, res) => {
    const id = req.params.id;
    const user = users.find((user) => user.id == id);
    if (user) {
        return res.json(user);
    } else {
        return res.status(404).json({message: "User not found."});
    }
})
app.post("/users/:id", (req, res) => {
      
    return res.json(users);
})

app.get("/todos/:id", (req, res) => {

    const id = req.params.id;
    const todo = todos.find((todo) => todo.id == id);
    if (todo) {
        return res.json(todo);
    } else {
        return res.status(404).json({message: "Todo not found."});
    }
})

app.post("/todos", (req, res) => {
    const todo = req.body;
    console.log(todo);
    todos.push(todo);
    return res.json(todos);
})

app.post("/users", (req, res) => {
    const user = req.body;
    console.log(user);
    users.push(user);
    return res.json(users);
})
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
var mysql = require('mysql');
var connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  password : null,
  database : 'todolist'
});
connection.connect(function(err) {
    if(err){
console.log(err.code);
console.log(err.fatal);
    }
})
$query = connection.query('SELECT * FROM todos', function (error, results, fields) {
  if (error) throw error;
  // connected!
});
connection.end(function(){
    console.log('connection closed');
});
$query = connection.query('SELECT * FROM users', function (error, results, fields) {
  if (error) throw error;
  // connected!
});
connection.end(function(){
    console.log('connection closed');
});
