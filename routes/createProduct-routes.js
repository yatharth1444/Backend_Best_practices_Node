const express = require('express')
const {createProduct, getProductStats, getProductAnalysis} = require('../controllers/productsCreate-Controller')
const router = express.Router()
router.post('/create-product', createProduct)
router.get('/stats', getProductStats)
router.get('/analysis', getProductAnalysis)


module.exports = router