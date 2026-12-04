import express from "express"
import { getCustomerProductByBrand, getCustomerProductById,getSearchCustomerProducts } from "../../controllers/client/product.controller.js"
import { authenticateClientMiddleware } from "../../middlewares/client/auth.middleware.js"

const clientProductRouter = express.Router()

clientProductRouter.post("/productId/:productId",authenticateClientMiddleware,getCustomerProductById)
clientProductRouter.post("/brand",authenticateClientMiddleware,getCustomerProductByBrand)
clientProductRouter.post("/search",authenticateClientMiddleware,getSearchCustomerProducts)

export default clientProductRouter