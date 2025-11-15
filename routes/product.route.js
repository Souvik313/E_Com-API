import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/product.model.js';
import { authorize } from '../middleware/auth.middleware.js';
import { getAllProducts, getProductById,getProductByCategory ,getProductByName , createNewProduct} from '../controllers/product.controller.js';
const productRouter = express.Router();

// Create new products
productRouter.post("/" , authorize, createNewProduct);
// Get all products
productRouter.get('/' , getAllProducts);

// Get product by Id (must come before /:categoryName to avoid conflicts)
productRouter.get('/id/:id' , getProductById);

// Get products by name search (must come before /:categoryName)
productRouter.get('/name/:name' , getProductByName);

// Get products by category (must be last as it's a catch-all route)
productRouter.get('/category/:categoryName' , getProductByCategory);

export default productRouter;