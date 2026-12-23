import express from "express";
import { createInward } from "../../controllers/operation/inward.controller.js";
import { authenticateUserMiddleware } from "../../middlewares/operation/auth.middleware.js";

const inwardRouter = express.Router();

inwardRouter.post("/CreateInward", authenticateUserMiddleware, createInward);

export default inwardRouter;
