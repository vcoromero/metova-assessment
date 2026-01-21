const express = require('express')
const app = express()
const port = 3000

let arrTODO = []
let id = 1
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    console.log(`GET / - Returning ${arrTODO.length} tasks`)
    res.status(200).json(arrTODO)
})

app.post('/', (req, res) => {
    const { name, isCompleted } = req.body;
    
    if (!name || typeof name !== 'string' || name.trim() === '') {
        console.log('POST / - Validation error: Invalid or missing name')
        return res.status(400).json({ error: 'Name is required and must be a non-empty string' })
    }
    
    if (typeof isCompleted !== 'boolean') {
        console.log('POST / - Validation error: isCompleted must be boolean')
        return res.status(400).json({ error: 'isCompleted must be a boolean' })
    }
    
    const newTask = { id, name: name.trim(), isCompleted }
    arrTODO.push(newTask)
    console.log(`POST / - Task created successfully: ID ${id}, Name: "${name.trim()}", Completed: ${isCompleted}`)
    id++
    res.status(201).json(newTask)
})

app.put('/:id', (req, res) => {
    const taskId = parseInt(req.params.id)
    
    if (isNaN(taskId)) {
        console.log(`PUT /${req.params.id} - Validation error: Invalid task ID`)
        return res.status(400).json({ error: 'Invalid task ID' })
    }
    
    const { name, isCompleted } = req.body
    const taskIndex = arrTODO.findIndex(task => task.id === taskId)
    
    if (taskIndex === -1) {
        console.log(`PUT /${taskId} - Task not found`)
        return res.status(404).json({ error: 'Task not found' })
    }
    
    if (name !== undefined) {
        if (typeof name !== 'string' || name.trim() === '') {
            console.log(`PUT /${taskId} - Validation error: Invalid name`)
            return res.status(400).json({ error: 'Name must be a non-empty string' })
        }
        arrTODO[taskIndex].name = name.trim()
    }
    
    if (isCompleted !== undefined) {
        if (typeof isCompleted !== 'boolean') {
            console.log(`PUT /${taskId} - Validation error: isCompleted must be boolean`)
            return res.status(400).json({ error: 'isCompleted must be a boolean' })
        }
        arrTODO[taskIndex].isCompleted = isCompleted
    }
    
    console.log(`PUT /${taskId} - Task updated successfully:`, arrTODO[taskIndex])
    res.status(200).json(arrTODO[taskIndex])
})

app.listen(port, () => {
    console.log(`Task app is running on port ${port}`)
})
