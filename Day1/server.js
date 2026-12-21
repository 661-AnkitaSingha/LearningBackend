const express = require('express')
const app = express()
app.use(express.json())

const students = []

app.post('/students', (req, res) => {
    const newStudent = req.body
    students.push(newStudent)
    console.log("New student added:", newStudent)
    res.send(newStudent)
})

app.get('/students', (req, res) => {
    console.log("Fetching all students", students)
    res.send(students)
})

app.put('/students/:id', (req, res) => {
    console.log(req.params)
    console.log(req.params.id)
    res.send("Update student with id: " + req.params.id)
})

app.delete('/students/:id', (req, res) => {
    console.log(req.params)
    console.log(req.params.id)
    res.send("Delete student with id: " + req.params.id)
})
app.get('/students', (req, res) => {
    console.log("Fetching all students", students)
    res.send(students)
})

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})