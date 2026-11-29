import { customerModel } from "../../models/client/clientUser.model.js";
import { userIdCountModel } from "../../models/operation/userIdCount.model.js";
import { config } from "../../config/config.js";
import jwt from "jsonwebtoken";

export async function registerClientController(req, res, next) {
    try {
        const {
            name,
            outletName,
            password,
            phone,
            addressesDetail: { address, landmark, city, state, pincode } = {},
        } = req.body;

        const email = req.body.email?.toLowerCase().trim();

        if (!password || password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters",
            });
        }

        const orConditions = [{ email }];
        if (phone) orConditions.push({ phone });

        const existingCustomer = await customerModel.findOne({ $or: orConditions });
        if (existingCustomer) {
            return res.status(409).json({
                success: false,
                message: "A customer already exists with this email or phone number",
            });
        }

        const generated = await userIdCountModel
            .findOneAndUpdate(
                {},
                { $inc: { userIdCount: 1 } },
                { new: true, upsert: true }
            )
            .select("userIdCount");

        const customer = await customerModel.create({
            customerId: generated.userIdCount,
            name,
            outletName,
            email,
            phone: phone || undefined,
            passwordHash: password,
            addressesDetail: { address, landmark, city, state, pincode },
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            customer: {
                customerId: customer.customerId,
                name: customer.name,
                outletName: customer.outletName,
                email: customer.email,
                phone: customer.phone,
                addressesDetail: customer.addressesDetail,
                status: customer.status,
            },
        });
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ success: false, message: err.message });
        }
        if (err.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A customer already exists with this email or phone number",
            });
        }
        return next(err);
    }
}

export async function loginClientController(req, res, next) {
    try {
        const email = req.body?.email?.trim().toLowerCase();
        const { password } = req.body ?? {};

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const customer = await customerModel.findOne({ email }).select("+passwordHash");
        if (!customer || !(await customer.compareClientPassword(password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        if (customer.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "This customer account is blocked",
            });
        }

        const token = jwt.sign(
            {
                customerId: customer.customerId,
                name: customer.name,
                email: customer.email,
            },
            config.JWT_SECERT,
            { expiresIn: "7d" }
        );

        res.cookie("token", token);

        return res.status(200).json({
            success: true,
            message: "Customer login successful",
            customer: {
                customerId: customer.customerId,
                name: customer.name,
                outletName: customer.outletName,
                email: customer.email,
                phone: customer.phone,
                addressesDetail: customer.addressesDetail,
                status: customer.status,
            },
        });
    } catch (err) {
        err.status = 500
        next(err)
    }
}
