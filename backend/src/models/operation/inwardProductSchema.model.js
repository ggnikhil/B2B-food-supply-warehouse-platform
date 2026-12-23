import mongoose from "mongoose";

const inwardItemSchema = new mongoose.Schema({
    productId: {
        type: Number,
        required: [true, "Product id is required"]
    },
    invoiceQty: {
        type: Number,
        default: 0,
        min: 0
    },
    receivedQty: {
        type: Number,
        required: [true, "Received quantity is required"],
        min: 0
    },
    damagedQty: {
        type: Number,
        default: 0,
        min: 0
    },
    binLocation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "binlocation"
    },
    batchNo: {
        type: String,
        default: "BATCH-302",
        trim: true
    },
    expiryDate: {
        type: Date,
        default: null
    }
});

const inwardSchema = new mongoose.Schema(
    {
        grnNumber: {
            type: String,
            unique: true,
            default: () => `GRN-${Date.now()}`
        },
        vendorName: {
            type: String,
            default: "Demo Vendor",
            trim: true
        },
        invoiceNumber: {
            type: String,
            default: () => `INV-${Date.now()}`,
            trim: true
        },
        vehicleNumber: {
            type: String,
            default: "MH04NG2912",
            trim: true
        },
        items: {
            type: inwardItemSchema,
            required: [true, "Item is required"]
        },
        status: {
            type: String,
            enum: ["DRAFT", "COMPLETED"],
            default: "DRAFT"
        },
        receivedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        completedAt: {
            type: Date
        }
    },
    { timestamps: true }
);

inwardSchema.index(
    { vendorName: 1, invoiceNumber: 1, "items.productId": 1 },
    { unique: true, collation: { locale: "en", strength: 2 } }
);


export const inwardModel = new mongoose.model("InwardProduct",inwardSchema)