import express from 'express'
import { getUsers,addStudent,Update,deleteStudent} from '../Controller/Students.js'

let route = express.Router()
route.get('/students', getUsers)
route.post('/students', addStudent)
route.put('/students/:id', Update)
route.delete('/students/:id', deleteStudent)

export default route
