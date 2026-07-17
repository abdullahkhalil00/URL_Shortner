const express = require('express')
const {handleUserSignUP , handleUserlogin} = require('../controler/user')

const router = express.Router() 

router.post('/',handleUserSignUP )
router.post('/login' , handleUserlogin)
module.exports  = router