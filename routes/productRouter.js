import express from 'express';
import { createProduct, getProducts } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.get('/', getProducts);
productRouter.post('/', createProduct);
productRouter.get("/:productID", getProductId)
productRouter.delete("/:productID",updateProduct)
productRouter.get("/:productID", getProductId)

export default productRouter;