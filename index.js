const express = require('express')
require("dotenv").config();
const path = require('path')
const app = express()
const PORT = process.env.PORT || 8001;
const cookieParse = require('cookie-parser')
const URL = require('./models/url')
const { connectToMongoose } = require('./connection/connection')
const {restrictToLoggedIn , checkAuth} = require('./middleware/auth')



    // ---------Router 
const staticRouter = require('./router/staticRouter')
const urlRoute = require('./router/url')
const userRouter = require('./router/user')
// ------Connect To MongoDB
connectToMongoose(process.env.MONGODB_URI)
    .then(() => console.log("Connected"))

// -----------MiddleWare 
app.set("view engine", "ejs");
app.set("views", path.resolve('./views'))
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParse())



// -------StaticRouter
app.use("/",checkAuth,staticRouter)


// -------userRouter 
app.use('/user',  userRouter)


// -------URLRouter
app.use('/url', restrictToLoggedIn ,urlRoute)
app.get('/url/:shortID', async (req, res) => {
    const shordId = req.params.shortID;
    const entry = await URL.findOneAndUpdate(
        {
            shordId,
        },
        {
            $push: {
                vistHistory: {
                    timestamp: Date.now(),
                },
            },
        }
    );

    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectURL);

}
)


app.listen(PORT, () => console.log("Server Started")) 