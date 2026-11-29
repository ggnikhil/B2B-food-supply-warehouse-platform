import jwt from "jsonwebtoken";
import { config } from "../../config/config.js";
import { customerModel } from "../../models/client/clientUser.model.js";

export const authenticateClientMiddleware = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }

    try {
        const decoded = jwt.verify(token, config.JWT_SECERT);
        if (!decoded.customerId) {
            return res.status(401).json({
                success: false,
                message: "Invalid client authentication token",
            });
        }

        const customer = await customerModel.findOne({ customerId: decoded.customerId });
        if (!customer) {
            return res.status(401).json({
                success: false,
                message: "Customer account not found",
            });
        }

        if (customer.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "This customer account is blocked",
            });
        }
        req.user = customer;
        return next();
    } catch (err) {
        if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token",
            });
        }
        return next(err);
    }
};
