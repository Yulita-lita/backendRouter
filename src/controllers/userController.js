require('dotenv').config()
const connectionPool = require("../config/db")
const bcrypt = require ('bcrypt')
const jwt = require ('jsonwebtoken')
// const login = (req, res) => {
//     req.send ("Ini Halaman Login")


const register = (req, res) => {
    let {nama, email, pass} = req.body
    let queryText =`SELECT * FROM tb_user WHERE email = '${email}'`

    connectionPool.query (queryText, (err, result) => {
        if (err) {
            console.error (err)
            return res.status(500).json ({
                status : "Failed",
                Message : err.message
            })
        }
        if (result.length > 0) {
            return res.status (500).json ({
            status : "Failed",
            Message : "Email sudah terdaftar"
            })
        }
        
    bcrypt.hash (pass, 10, (err, hashedPassword) => {
        if (err) {
            console.err (err)
            return res.status (500). json({
                status : "Failed",
                Message : err.message
                })
            }
    let insertQuery = `INSERT INTO tb_user (nama, email, password)
                       VALUE ( "${nama}", "${email}", "${hashedPassword}")`
    connectionPool.query (insertQuery, (err, result) => {
        if (err) {
            console.error (err)
            return res.status(500).json({
                status : "Failed", 
                message : err.message
        })
        }
    res.status (200)
    res.json ({ 
        message : "User berhasil dibuat",
        status : "Succes",
        result : result
    })
    })
})
})
}

const login = (req, res) => {
    let {email, pass} = req.body
    let queryText = `SELECT * FROM tb_user WHERE email_tb_user = "${email}"`

    connectionPool.query (queryText, (err, result) =>{
        if (err) {
            console.error (err)
            return res.status(500).json({
                status : "Failed", 
                message : err.message
            })
        }

        const user = result[0]

        if (!user) {
            return res.status(401).json({
            status : "Failed", 
            message : "Invalid Credential user"
            })
        }

        bcrypt.compare(pass, user.password, (err, isMatch) =>{
            if (!isMatch){
                return res.status(401).json({
                status : "Failed", 
                message : "Invalid Credential match"
                })
            }

            const accessToken = jwt.sign({email : user.email_tb_user}, process.env.JWT_SECRET)
            res.json (accessToken)
        })
    })

}

module.exports= {login, register}