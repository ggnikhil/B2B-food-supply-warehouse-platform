import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const customerSchema = new mongoose.Schema(
    {
        customerId:{
            type:Number,
            required:true
        },
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },
        outletName: {
            type: String,
            required: [true, "Outlet name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
        },
        passwordHash: {
            type: String,
            required: [true, "Password is required"],
            select: false,
        },
        addressesDetail: {
            address: {
                type: String,
                required: [true, "Address is required"],
                trim: true,
            },
            landmark: {
                type: String,
                trim: true,
            },
            city: {
                type: String,
                required: [true, "City is required"],
                trim: true,
            },
            state: {
                type: String,
                required: [true, "State is required"],
                trim: true,
            },
            pincode: {
                type: String,
                required: [true, "Pincode is required"],
                match: [/^\d{6}$/, "Pincode must be 6 digits"],
            },
        },
        phone: {
            type: String,
            unique: true,
            sparse: true,
            trim: true,
            match: [/^[6-9]\d{9}$/, "Enter a valid 10 digit phone number"],
        },
        status: {
            type: String,
            enum: ["active", "blocked"],
            default: "active",
        },
    },
    { timestamps: true }
);

customerSchema.pre("save", async function () {
    if (!this.isModified("passwordHash")) return;

    this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
});

customerSchema.methods.compareClientPassword = function (givenPassword) {
    return bcrypt.compare(givenPassword, this.passwordHash);
};

export const customerModel = mongoose.model("Customer", customerSchema);