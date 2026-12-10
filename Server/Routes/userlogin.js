import {login,profile,register} from "../Controller/register.js"
import { verify } from "../middleware/Verify.js"
import express from "express";
import {rolebase} from "../middleware/rolebase.js"

let router=express.Router();
console.log("User routes loaded")
router.post('/admin',rolebase('admin'),register)
router.get('/home',rolebase('admin','student','staff'),login)
router.get('/profile',rolebase('admin','student','staff'),verify,profile)

export default router