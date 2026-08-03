let tasks = require('../data/tasks');

// Let's generate a simple ID starting from 1
let currentId = 1;

const getTasks = (req, res) => {
  res.status(200).json({
    success: true,
    data: tasks
  });
};

const getTaskById = (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id, 10));
  if (!task) {
    return res.status(404).json({
      success: false,
      error: "Task not found"
    });
  }
  res.status(200).json({
    success: true,
    data: task
  });
};

const createTask = (req, res) => {
  const { title, completed } = req.body;
  const newTask = {
    id: currentId++,
    title,
    completed: completed || false
  };
  tasks.push(newTask);
  res.status(201).json({
    success: true,
    data: newTask
  });
};

const updateTask = (req, res) => {
  const { title, completed } = req.body;
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id, 10));
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      error: "Task not found"
    });
  }
  
  // Update task
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title !== undefined ? title : tasks[taskIndex].title,
    completed: completed !== undefined ? completed : tasks[taskIndex].completed
  };
  
  res.status(200).json({
    success: true,
    data: tasks[taskIndex]
  });
};

const deleteTask = (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id, 10));
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      error: "Task not found"
    });
  }
  
  tasks.splice(taskIndex, 1);
  res.status(200).json({
    success: true,
    data: { message: "Task deleted successfully" }
  });
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
