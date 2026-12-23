import { inwardModel } from "../../models/operation/inwardProductSchema.model.js";
import { binLocationLabelModel } from "../../models/operation/binLabel.model.js";
import { productMasterModel } from "../../models/operation/productMaster.model.js";
import mongoose from "mongoose";

export async function createInward(req, res, next) {
    try {
        const user = req.user
        const { vendorName, invoiceNumber, vehicleNumber, status, items,receivedBy } = req.body

        const checkProduct = await productMasterModel.findOne({ productId: items.productId })

        if (!checkProduct) {
            return res.status(404).json({
                success: false,
                message: `Incorrect Product Id ${items.productId}`,
            })
        }

        const checkBinLoaction = await binLocationLabelModel.findOne({ binCode: items.binLocation })

        if (!checkBinLoaction) {
            return res.status(404).json({
                success: false,
                message: `Incorrect Bin Location ${items.binLocation}`
            })
        }

        const inwardRecords = await inwardModel.create({
            vendorName,
            invoiceNumber,
            vehicleNumber,
            items: {
                ...items,
                binLocation: checkBinLoaction._id
            },
            receivedBy: user?._id
        })

        return res.status(201).json({
            success: true,
            message: "Product Inward Successfully",
            inwardDetails: {
                grnNumber: inwardRecords.grnNumber,
                vendorName: inwardRecords.vendorName,
                invoiceNumber: inwardRecords.invoiceNumber,
                vehicleNumber: inwardRecords.vehicleNumber,
                status: inwardRecords.status,
                receivedBy:user.userId,
                items: {
                    productId: checkProduct.productId,
                    productName: checkProduct.productName,
                    brand: checkProduct.brand,
                    category: checkProduct.classification?.category,
                    invoiceQty: inwardRecords.items.invoiceQty,
                    receivedQty: inwardRecords.items.receivedQty,
                    damagedQty: inwardRecords.items.damagedQty,
                    binDetail:{checkBinLoaction},
                    batchNo: inwardRecords.items.batchNo,
                    expiryDate: inwardRecords.items.expiryDate
                },
                createdAt: inwardRecords.createdAt
            }
        })

    } catch (err) {
        next(err);
    }
}
