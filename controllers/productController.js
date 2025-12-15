import { response } from "express"
import productModel from "../models/productModel.js"


const listProducts =async (req, res) => {
    try {
        const products = await productModel.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ status: 500, message: error.message });
    }
}

const addProduct = async (req, res) => {
    try {
        const {name, description,price,category, subCategory, bestSeller, sizes} = req.body
        const imageUrls = req.files.map(file => file.path)

        const product = {
            name,
            description,
            price,
            category,
            subCategory,
            bestSeller,
            sizes: Array.isArray(sizes) ? sizes : [sizes],
            date : Date.now(),
            imageUrls
        }
        const savedProduct = await product.save()
        res.json({status: 201, message : "Product added", data : savedProduct})
        
    } catch (error) {
        res.json({status: 404, message : error.message})

    }
}

const removeProduct = async (req, res) => {
    try {
        const {id} = req.params
        const deletedProduct = await productModel.findByIdAndDelete(id)
        if (!deletedProduct) {
            return res.status(404).json({ status: 404, message: "Product not found" });
        }
        res.status(200).json({ status: 200, message: "Product deleted", data: deleted });

        // productModel.findByIdAndDelete(id)
    } catch (error) {
        res.json({status: 400, message : error.message})
    }

}

const singleProduct =async (req, res) => {
    try {
        const {id} = req.params
        const product = await productModel.findById(id);
        if (!product) {
            return res.status(404).json({ status: 404, message: "Product not found" });
        }

        res.status(200).json(product);

    } catch (error) {
        res.json({status: 404, message : error.message})

    }
}


export {listProducts, addProduct, removeProduct, singleProduct}