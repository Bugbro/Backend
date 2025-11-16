const express = require("express");
const { addTodoTask, getTodoTask, deleteTodo } = require("../controllers/todoController");
const { verifyToken } = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/", verifyToken, getTodoTask)
router.post("/",verifyToken, addTodoTask);  //protected routes
router.get("/delete/:id", verifyToken, deleteTodo);

module.exports = router;