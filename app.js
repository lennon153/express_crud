const express = require("express")
const bodyParser = require("body-parser");

const UserRoute = require("./routes/userRoute")


const app = express()
app.use(bodyParser.json())

app.use("/users",UserRoute)

app.listen(3000,()=>{
    console.log("Server running on port 3000");
})