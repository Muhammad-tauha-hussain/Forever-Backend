import express from 'express';
import { addProduct, listProducts, singleProduct, removeProduct } from '../controllers/productController.js';
import upload from '../middleware/multer.js';
import adminAuth from '../middleware/adminAuth.js';

export const productRoute = express.Router();

productRoute.post('/add', adminAuth,upload.array('files', 3), addProduct);
productRoute.post('/remove', removeProduct);
productRoute.get('/single/:id', singleProduct);
productRoute.get('/list', listProducts);
