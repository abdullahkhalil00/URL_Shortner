const { getUser } = require("../services/auth");




async function restrictToLoggedIn(req,res,next) {
    const userID = req.cookies.uuid;
    if(!userID) return res.redirect("/login" );
    const user = getUser(userID)
    if(!user) return res.redirect("/login");

    req.user = user
    next()
}

async function checkAuth(req,res,next) {
    const userID = req.cookies.uuid;
    const user = getUser(userID)

    req.user = user
    next()
}

module.exports = {
    restrictToLoggedIn,
    checkAuth
    
}