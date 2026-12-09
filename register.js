
import { Register } from "../model/Register.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

export const register = async (req, res) => {
    const { name, email, password } = req.body

    let user = await Register.findOne({ email })

    if (user) {
        return res.status(400).json({
            message: 'User already exists'
        })
    }

    let pass = bcrypt.hashSync(password, 10)

    let newuser = await Register.create({
        name,
        email,
        password: pass
    })

    res.status(201).json({
        message: 'User created successfully',
        user: newuser
    })
}

export const login = async (req, res) => {
    const { email, password } = req.body

    let user = await Register.findOne({ email })

    if (!user) {
        return res.send('User not existed')
    }

    let match = bcrypt.compareSync(password, user.password)

    if (!match) {
        return res.send('Password or email incorrect')
    }

    let token = jwt.sign({
        id: user._id,
        email: user.email
    },
        'Jairu123',
        { expiresIn: '1h' }
    )
    res.cookie('token',token,{httpOnly:true})

    res.status(200).json({
        message: 'Login Successful',
        token: token
    })
}

export const profile = async (req, res) => {
    let user = await Register.findById(req.user.id).select("-password")

    res.status(200).json(user)
}
