const Book = require('../model/Book')
const author = require('../model/Author')
const createAuthor = async(req, res)=>{
    try {
        const authors = new author(req.body)
        await authors.save()
        res.status(200).json({
            success: true,
            message: "new author created",
            data: authors
        })
    } catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({
            success: false,
            message: " something went wrong"
        })       
    }
}
const createBook = async(req, res)=>{
    try {
        const book = new Book(req.body)
        await book.save()
        res.status(200).json({
            success: true,
            message: "new author created",
            data: book
        })
    } catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({
            success: false,
            message: " something went wrong"
        })       
    }
}
const getBookWithAuthor = async(req, res)=>{
    try {
        const book = await Book.findById(req.params.id).populate("author")
        if(!book){
            res.status(404).json({
                message: 'book wasnt found',
                success:false
            })

        }
        res.status(200).json({
            success: true,
            data: book
        })
    }  catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({
            success: false,
            message: " something went wrong"
        })       
    }
}
module.exports = {createAuthor, createBook, getBookWithAuthor}