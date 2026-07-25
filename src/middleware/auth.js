const jwt = require ('jsonwebtoken')
const {authPlaugins} = require('mysql2')
require ('dotenv').config()

const authJWT = (req, res, next) => {
    const authHeader = req.header('Authorization')
    // console.log (authHeader)

    if (!authHeader) {
        var err = "You're not Authorized"
        res.setHeader('www-Authenticate','bearer')

        return res.status (401).json({
            status : "Ditolak",
            Message : "Anda belum login"
        })
    }

    console.log (authHeader)
    const token = authHeader.split(" ") [1]
    console.log (token)
    if (!token) {
        return res.status (401).json({
            status : "Ditolak",
            Message : "Format token yang diinput salah 'bearer' <token>"
        })
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status (401).json({
            status : "Ditolak",
            Message : "Token yang invalid"
        })
        }else{
        req.user = user
        console.log (user)

        next ()

        }
    })
}
 module.exports = {authJWT}