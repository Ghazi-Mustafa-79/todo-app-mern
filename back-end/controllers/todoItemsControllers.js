const TodoItem = require("../models/TodoItem");

exports.createTodoItem = async (req, res, next) => {
  console.log(req.body);
  const { task, date } = req.body;
  const todoItem = new TodoItem({ task, date });
  await todoItem.save();
  res.status(201).json(todoItem);
};
exports.getTodoItems = async (req, res, next) => {
  const todoItems = await TodoItem.find();
  res.status(200).json(todoItems);
};


exports.deleteTodoItem = async (req, res, next) => {
  try {
    const { id } = req.params; // ✅ Correct way
    const deletedItem = await TodoItem.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Deleted successfully", _id: id });
  } catch (error) {
    next(error);
  }
};
exports.markCompleted = async (req, res, next) => {
  const { id } = req.params.id;
  const todoItem = await TodoItem.findById(id);
  if (!todoItem) {
    return res.status(404).json({ message: "Todo item not found" });
  }
  todoItem.completed = true;
  await todoItem.save();
  res.status(200).json(todoItem);
};
