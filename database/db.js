const mongoose = require('mongoose')
const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.mongoDB_URI)
        console.log("database connected successfully")
    } catch (error) {
        console.log("there was some error connecting database",error)
        process.exit(1)
    }
    

}
module.exports = connectDB