const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const validateTaskId = require('../middleware/validateTaskId');

router.get('/', getTasks);
router.get('/:id', validateTaskId, getTaskById);
router.post('/', createTask);
router.put('/:id', validateTaskId, updateTask);
router.delete('/:id', validateTaskId, deleteTask);

module.exports = router;
