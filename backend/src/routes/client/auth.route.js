import express from "express"
import {
    loginClientController,
    registerClientController,
} from "../../controllers/client/auth.controller.js";
import {
    validateClientLogin,
    validateClientRegister,
} from "../../validator/client/auth.validator.js";

import { authenticateClientMiddleware } from "../../middlewares/client/auth.middleware.js";

const clientAuthRouter = express.Router()

clientAuthRouter.post("/register", validateClientRegister, registerClientController);
clientAuthRouter.post("/login", validateClientLogin, loginClientController);

export default clientAuthRouter;
