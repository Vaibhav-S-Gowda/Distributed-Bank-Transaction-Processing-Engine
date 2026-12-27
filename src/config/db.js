const mongoose = require("mongoose");

function connectToDB() {

    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("Server is connected to DB!")
        })
        .catch(err => {
            console.log("Error occurred while connecting to DB!")
            process.exit(1)
        })

}

module.exports = connectToDB