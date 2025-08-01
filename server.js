require('dotenv').config()
const express = require('express')
const mongodbConnection = require('./database/db')
const createProductsRoute = require('./routes/createProduct-routes')
const bookRoutes = require('./routes/book-router')

const app = express()

mongodbConnection()
console.log("database connected successfully");

app.use(express.json())
app.use('/products', createProductsRoute)
app.use('/books', bookRoutes)


const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`Server starts at port ${PORT} `);
    
})