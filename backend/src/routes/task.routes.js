const express = require('express')
const { allTasks, createTask, getOneTask, deleteTask, updateTask } = require('../controllers/task.controllers')
const {authMiddleware} = require('../middleware/auth.middleware')
const validate = require("../middleware/validate.middleware")
const { taskSchema } = require('../validations/task.validation')

const router = express.Router()

router.get('/', authMiddleware,allTasks)
router.post('/', authMiddleware,validate(taskSchema),createTask)
router.get('/:id', authMiddleware,getOneTask)
router.delete('/:id', authMiddleware,deleteTask)
router.patch('/:id', authMiddleware,updateTask)

module.exports = router 