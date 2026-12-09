import express from 'express'
import {adduser,users,singleuser,updateuser,deleteuser} from '../Controller/users.js'

let route=express.Router()

route.post('/users',adduser)
route.get('/users',users)
route.get('/users/:id',singleuser)
route.put('/users/:id',updateuser)
route.delete('/users/:id',deleteuser)

export default route