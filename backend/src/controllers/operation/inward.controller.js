import { inwardModel } from "../../models/operation/inwardProductSchema.model.js";
import { binLocationLabelModel } from "../../models/operation/binLabel.model.js";
import { productMasterModel } from "../../models/operation/productMaster.model.js";
import { inventoryModel } from "../../models/operation/inventory.model.js";

const warehouseCode = "MUM3";

export async function createInwardController(req, res, next) {
    try {
        const user = req.user;
        const { vendorName, invoiceNumber, vehicleNumber, items,receivedBy } = req.body;

        if (!items) {
            return res.status(400).json({ success: false, message: "Items required" });
        }

        const invoiceQty = Number(items.invoiceQty);
        const receivedQty = Number(items.receivedQty);
        const damagedQty = Number(items.damagedQty || 0);

        if (![invoiceQty, receivedQty, damagedQty].every((n) => Number.isInteger(n) && n >= 0) ||
            receivedQty > invoiceQty || damagedQty > receivedQty) {
            return res.status(400).json({ success: false, message: "Invalid quantity" });
        }

        const product = await productMasterModel.findOne({ productId: items.productId });
        if (!product) {
            return res.status(404).json({ success: false, message: `Incorrect Product Id ${items.productId}` });
        }

        const bin = await binLocationLabelModel.findOne({ binCode: items.binLocation });

        if (!bin) {
            return res.status(404).json({ success: false, message: `Incorrect Bin Location ${items.binLocation}` });
        }

        if (bin.zone !== product.classification?.zone) {
            return res.status(400).json({ success: false, message: "Bin zone does not match product zone" });
        }

        const inward = await inwardModel.create({
            vendorName,
            invoiceNumber,
            vehicleNumber,
            items: { ...items, binLocation: bin._id },
            receivedBy: user._id
        });

        try {
            const key = { productId: product.productId, warehouseCode };
            const slot = { binCode: bin.binCode, batchNo: items.batchNo || "NA" };
            const qty = receivedQty - damagedQty;

            const result = await inventoryModel.updateOne(
                { ...key, bins: { $elemMatch: slot } },
                { $inc: { "bins.$.stock.onHand": qty } }
            );

            if (result.matchedCount === 0) {
                await inventoryModel.updateOne(
                    { ...key, bins: { $not: { $elemMatch: slot } } },
                    { $push: { bins: { ...slot, expiryDate: items.expiryDate, stock: { onHand: qty } } } },
                    { upsert: true, runValidators: true }
                );
            }
        } catch (err) {
            await inward.deleteOne();
            throw err;
        }

        return res.status(201).json({
            success: true,
            message: "Product Inward Successfully",
            inwardDetails: {
                grnNumber: inward.grnNumber,
                vendorName: inward.vendorName,
                invoiceNumber: inward.invoiceNumber,
                vehicleNumber: inward.vehicleNumber,
                status: inward.status,
                receivedBy: user.userId,
                items: {
                    productId: product.productId,
                    productName: product.productName,
                    brand: product.brand,
                    category: product.classification?.category,
                    invoiceQty: inward.items.invoiceQty,
                    receivedQty: inward.items.receivedQty,
                    damagedQty: inward.items.damagedQty,
                    binCode: bin.binCode,
                    batchNo: inward.items.batchNo,
                    expiryDate: inward.items.expiryDate
                },
                createdAt: inward.createdAt,
                receivedBy:user.userId
            }
        });
    } catch (err) {
        next(err);
    }
}

export async function getAllInwardRecordController(req, res, next) {
    try {
        const inwardRecords = await inwardModel
            .find()
            .populate("receivedBy", "userId name")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: inwardRecords.length,
            inwardRecords
        });
    } catch (err) {
        next(err);
    }
}