const express = require("express");
const cors = require("cors");
const pool = require("./config/db.js")


const app = express();

//Middlewares
app.use(cors());
app.use(express.json()); //req.body

//Routes

//Create a todo

app.post("/todos", async (req, res) => {
    try{
        const {description} = req.body;
        const newTodo = await pool.query("insert into todo(description) values ($1) returning *",
            [description]);

        res.json(newTodo.rows[0])
    }
    catch(err){
        console.error(err.message);
    }

})


//Get all todos

app.get("/todos", async (req, res) => {
    try {
        const results = await pool.query("select * from todo");
        res.json(results.rows);
    }
    catch(err){
        console.error(err.message);
    }
})

//get a todo

app.get("/todos/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const todo = await pool.query("select * from todo where todo_id = $1",
            [id]);

        res.json(todo.rows[0])
    }
    catch(err){
        console.error(err.message);
    }
})

//update a todo

app.put("/todos/:id", async (req, res) =>{
    try{
        const {id} = req.params;
        const {description} = req.body;
        const updateTodo = await pool.query("update todo set description = $1 where todo_id = $2",
        [description, id]);

        res.json("updated successfully");
    }
    catch(err){
        console.error(err.message);
    }
})

//delete a todo

app.delete("/todos/:id", async (req, res) => {
    try{
        const {id} = req.params;
        const deleteTodo = await pool.query("delete from todo where todo_id = $1", [id])
        res.json("deleted successfully");
    }
    catch(err){
        console.error(err.message);
    }
})


app.listen(5000, () => {
    console.log('Server started on http://localhost:5000');
})