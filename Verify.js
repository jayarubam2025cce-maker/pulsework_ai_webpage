
import jwt from 'jsonwebtoken'

export const verify = (req, res, next) => {
    let user = req.headers.authorization
    let t=req.cookies.token

    if (!user || !user.startsWith("Bearer ")) {
        return res.status(400).json({
            message: 'Invalid token or expired'
        })
    }

    let token = user.split(' ')[1]

    try {
        let valid = jwt.verify(token, 'Jairu123')

        req.user = valid

        next()
    }
    catch (err) {
        return res.status(401).json({
            message: 'Not valid user'
        })
    }
}
