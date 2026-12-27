require("dotenv").config()

const app = require("./src/app")
const connectToDB = require("./src/config/db")

connectToDB()

// For instantiating the server
app.listen(3000, () => {
    console.log("Server instantiated on port 3000!");
})