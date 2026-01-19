const Product = require('../models/productModel')

// Business Logic

const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find()

        if (allProducts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "There is no product"
            })
        }

        res.status(200).json({
            success: true,
            product: allProducts
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const createProducts = async (req, res) => {
    try {
        const { name, price, description, category } = req.body

        const newProduct = new Product({
            name,
            price,
            description,
            category
        })

        await newProduct.save()

        res.status(201).json({
            success: true,
            product: newProduct
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const updateProducts = async (req, res) => {
    try {
        const { id } = req.params
        const { name, price, description, category } = req.body

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { name, price, description, category },
            { new: true }
        )

        if(!updatedProduct){
            return res.status(404).json({
                message: "Cannot find product"
            })
        }

        res.status(200).json({
            success: true,
            product: updatedProduct
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


const deleteProducts = async (req, res) => {
    try {
        const { id } = req.params
        const deletedProduct = await Product.findByIdAndDelete(id)

        if(!deletedProduct){
            return res.status(404).json({
                message: 'Product not found, cannot delete'
            })
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

module.exports = {
    getProducts,
    createProducts,
    updateProducts,
    deleteProducts
}
