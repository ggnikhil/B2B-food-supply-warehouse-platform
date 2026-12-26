import mongoose from "mongoose";

const binSchema = new mongoose.Schema({
    binCode: { type: String, required: [true, "Bin Code is required"] },
    batchNo: { type: String, default: "NA" },
    expiryDate: { type: Date, default: null },
    stock: {
        onHand: { type: Number, default: 0, min: 0 },
        reserved: { type: Number, default: 0, min: 0 }
    },
    capacity: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, { _id: false });

const inventorySchema = new mongoose.Schema({
    productId: { type: Number, required: [true, "Product ID is required"] },
    warehouseCode: { type: String, required: [true, "Warehouse Code is required"] },
    bins: [binSchema]
}, { timestamps: true });

inventorySchema.index({ productId: 1, warehouseCode: 1 }, { unique: true });

export const inventoryModel = mongoose.model("inventory", inventorySchema);