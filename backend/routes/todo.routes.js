const express = require("express");
const {createTodo, readTodo, upadateTodo, deleteTodo} = require("../controller/todo.controller");

const router = express.Router();

router.post("/todos",createTodo);
router.get("/todos",readTodo);
router.put("/todos",upadateTodo);
router.delete("/todos",deleteTodo);



module.exports = router;