
// Statefull Authentication 

// const sessionIdtoUserMap = new Map();

// function setUser(id, user) {
//     sessionIdtoUserMap.set(id, user);
// }

// function getUser(id) {
//     return sessionIdtoUserMap.get(id);
// }

// module.exports = {
//     setUser,
//     getUser,
// };




// Stateless Authentication 

const jwt = require('jsonwebtoken')
const secret = "Hafiz123*#"
function setUser(user) {
    console.log(typeof user)
    return jwt.sign({user},secret)
}

function getUser(token) {
    if(!token) return null
    return jwt.verify(token  , secret)
}

module.exports = {
    setUser,
    getUser,
};