import { inventoryModel } from "../../models/operation/inventory.model.js";
import { inwardModel } from "../../models/operation/inwardProductSchema.model.js";
import { productMasterModel } from "../../models/operation/productMaster.model.js";

export async function getchInventoryByProductIdController(req, res, next) {
    try {
        const { productId } = req.body

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                success: false,
                message: "A valid product ID is required"
            });
        }

        // TEMPORARY: har request ka alag label, taaki warning na aaye
        const label = `db-to-node-${Date.now()}`
        console.time(label)

        const inventoryDetails = await inventoryModel.find({ productId }).sort({ warehouseCode: 1 });
        const inwardDeatil = await inwardModel.find({ "items.productId": productId }).sort({ createdAt: 1 });
        const productDetail = await productMasterModel.findOne({ productId });

        console.timeEnd(label)

        if (inventoryDetails.length === 0) {
            return res.status(404).json({
                success: false,
                message: `No inventory found for product ID ${productId}`
            });
        }

        return res.status(200).json({
            success: true,
            message: "Inventry Fetch Successfully",
            count: inventoryDetails.length,
            inventoryDetails,
            InwardHistory: inwardDeatil,
            productDetail
        });

    } catch (err) {
        next(err);
    }
}