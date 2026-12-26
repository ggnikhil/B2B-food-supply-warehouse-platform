import express from "express"
import { getchInventoryByProductIdController } from "../../controllers/operation/inventory.controller.js"

const inventoryRouter = express.Router()

inventoryRouter.get("/InventoryDeatailById", getchInventoryByProductIdController);

export default inventoryRouter
