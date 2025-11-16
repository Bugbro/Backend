const Todo = require("../models/todo");

const getTodoTask = async(req, res)=>{
    try {
        const userId = req.user.id;
        const taskInDb = await Todo.find({ user: userId });
        return res.render("home",{
            user : req.user,
            taskInDb : taskInDb
        });
    } catch (error) {
        console.log("Error while get todo task.");
        return res.json({ message: "Internal server error"});
    }
}

const addTodoTask = async (req, res)=>{
    try {
        const { todoTask } = req.body;
        if(!todoTask || todoTask.trim() === ""){
            console.log("Please enter task");
            return res.render("home");
        }
        const userId = req.user.id;
        await Todo.create({
            task: todoTask,
            user: userId
        });

        return res.redirect("/todo");
    } catch (error) {
        console.log("Error while adding task", error.message);
        return res.json({ message: "Internal Server Error."})
    }
};

const deleteTodo = async( req, res)=>{
    try {
        const userId = req.user.id;
        const deleteId = req.params.id;
        const todoInDb = await Todo.findOne({ _id: deleteId , user: userId  });
        if(!todoInDb){
            return res.redirect("/todo");
        }
        await Todo.deleteOne({ _id: deleteId });
        return res.redirect("/todo");
    } catch (error) {
        return res.json({message: "Error while deleting..."});
    }
}
module.exports = {
    addTodoTask, getTodoTask, deleteTodo
};