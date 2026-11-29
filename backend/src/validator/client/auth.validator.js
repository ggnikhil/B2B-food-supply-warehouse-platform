import { body, validationResult } from "express-validator";

const sendValidationErrors = (req, res, next) => {
    const result = validationResult(req);
    if (result.isEmpty()) return next();

    return res.status(400).json({
        success: false,
        message: "Request validation failed",
        errors: result.array().map(({ path, msg }) => ({ field: path, message: msg })),
    });
};

export const validateClientRegister = [
    body("name")
        .trim()
        .notEmpty().withMessage("Name is required"),
    body("outletName")
        .trim()
        .notEmpty().withMessage("Outlet name is required"),
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .bail()
        .isEmail().withMessage("Enter a valid email")
        .normalizeEmail(),
    body("password")
        .isString().withMessage("Password must be a string")
        .bail()
        .isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
    body("phone")
        .optional({ values: "falsy" })
        .trim()
        .matches(/^[6-9]\d{9}$/).withMessage("Enter a valid 10 digit phone number"),
    body("addressesDetail")
        .isObject().withMessage("Address details are required"),
    body("addressesDetail.address")
        .trim()
        .notEmpty().withMessage("Address is required"),
    body("addressesDetail.landmark")
        .optional()
        .trim(),
    body("addressesDetail.city")
        .trim()
        .notEmpty().withMessage("City is required"),
    body("addressesDetail.state")
        .trim()
        .notEmpty().withMessage("State is required"),
    body("addressesDetail.pincode")
        .trim()
        .matches(/^\d{6}$/).withMessage("Pincode must be 6 digits"),
    sendValidationErrors,
];

export const validateClientLogin = [
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .bail()
        .isEmail().withMessage("Enter a valid email")
        .normalizeEmail(),
    body("password")
        .isString().withMessage("Password is required")
        .bail()
        .notEmpty().withMessage("Password is required"),
    sendValidationErrors,
];
