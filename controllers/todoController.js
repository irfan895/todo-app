const Todo = require('../models/Todo');

// @desc Get all todos (with optional search)
const getTodos = async (req, res, next) => {
  try {
    const { q } = req.query;
    const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

// @desc Create todo
const createTodo = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if(!title) return res.status(400).json({ message: 'Title is required' });
    const todo = await Todo.create({ title, description });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// @desc Update todo
const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await Todo.findByIdAndUpdate(id, req.body, { new: true });
    if(!updated) return res.status(404).json({ message: 'Todo not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc Delete todo
const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.findByIdAndDelete(id);
    if(!deleted) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
