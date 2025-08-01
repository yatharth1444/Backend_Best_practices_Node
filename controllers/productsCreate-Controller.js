const Product = require('../model/products')
const getProductStats = async(req, res)=>{
  try {
    const result =  await Product.aggregate([
      {
        $match:{
          instock: true,
          price:{
            $gte: 100
          }
        }
      },
     {
      $group: {
        _id : "$category",
        avgPrice: {
          $avg: "$price",
        },
        count:{
          $sum: 1,
        }
      }
     }

    ])
    res.status(200).json({
      message: 'products with instock true and greater than 100 ',
      success: true,
      data: result
    })
  } catch (error) {
    console.log("something went wrong");
    
    res.status(500).json({
        success: false,
        message: "error while creating the product"
    })
  }
}
const getProductAnalysis = async(req, res)=>{
  try {
    const result = await Product.aggregate([
      {
        $match: {
          category: "Electronics",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$price",
          },
          averagePrice: {
            $avg: "$price",
          },
          maxProductPrice: {
            $max: "$price",
          },
          minProductPrice: {
            $min: "$price",
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalRevenue: 1,
          averagePrice: 1,
          maxProductPrice: 1,
          minProductPrice: 1,
          priceRange: {
            $subtract: ["$maxProductPrice", "$minProductPrice"],
          },
        },
      },
    ]);
  
    res.status(200).json({
      success : true,
      data: result,
    })
  } catch (error) {
    console.log("something went wrong");
    
    res.status(500).json({
        success: false,
        message: "error while creating the product"
    })
  }
}

const createProduct = async(req, res)=>{
  try {
    const {name, category, price, instock, tags} = req.body
    if(!name || !price){
        return res.status(400).json({
            success: false,
            message: "name and price are required while creating any product"
        })
    }
    const newProduct = new Product({
        name,
        category,
        price,
        instock,
        tags,
    })
    const saveProduct = await newProduct.save()
    res.status(200).json({
        message:'new product created successfully',
        product: saveProduct
    })
  } catch (error) {
    console.log("something went wrong");
    
    res.status(500).json({
        success: false,
        message: "error while creating the product"
    })
  }
}
module.exports = {createProduct, getProductStats, getProductAnalysis }   