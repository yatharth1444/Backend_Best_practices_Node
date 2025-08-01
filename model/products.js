const mongoose = require('mongoose')
const sampleProductsSchema = new mongoose.Schema({
   name:{
    type: String,
    required: true
   },
   category:{
    type: String,
    required: true
   },
   price:{
    type: Number,
    required: true
   },
   instock: {
    type: Boolean,
    required: true
   },
   tags:{
    type: [String],
   },
     },{
        timestamps: true
     } )
     const Product = mongoose.model('SampleProduct', sampleProductsSchema)
     module.exports = Product