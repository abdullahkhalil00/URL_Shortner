const {setUser, getUser}  = require('../services/auth')
const user = require('../models/user')
const URL = require('../models/url')
const {v4:uuidv4} = require('uuid')
async function handleUserSignUP(req, res) {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(404).json({ err: "Fill All field" })

    await user.create({
        name,
        email,
        password,
    })
    return res.redirect('/')
}


async function handleUserlogin(req, res) {
    const { email, password } = req.body
    const userdata = await user.findOne({ email, password })
    if (!userdata) return res.render("login" , { error: "Email or password is invalid" })
    const token = setUser(userdata)
    res.cookie("uuid" , token)
    return res.redirect('/')
}

module.exports = {
    handleUserSignUP,
    handleUserlogin
}