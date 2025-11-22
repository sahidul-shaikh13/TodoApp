
const pool = require("../model/db")

// create a Todo
const createTodo = async(req,res)=>{
    const {description} = req.body;
    const sql = "INSERT INTO todoitem(description) VALUES(?)";
    const result = await pool.execute(sql,[description]);
    res.json(result);

};

// read all todo

const readTodo = async(req,res)=>{
    const sql = "SELECT * FROM todoitem";
    const result = await pool.execute(sql);
    res.send(result[0]);
}

//update a todo;
const upadateTodo = async(req,res)=>{
    const{todo_id} = req.body;
    const {description} = req.body;
    const sql = "UPDATE todoitem SET description = ? WHERE todo_id = ?"; 
    const result = await pool.execute(sql,[description,todo_id]);
    res.send(result[0]);
    
}

//delete a todo

const deleteTodo = async(req,res)=>{
    const {todo_id} = req.body;
    const sql = "DELETE FROM todoitem WHERE todo_id = ?";
    const result = await pool.execute(sql,[todo_id]);
    res.send(result[0]);


}


module.exports = { 
    createTodo,
    readTodo,
    upadateTodo,
    deleteTodo
}
