import express from "express";
import { createInwardController, getAllInwardRecordController } from "../../controllers/operation/inward.controller.js";
import { authenticateUserMiddleware, authorizationmidleware } from "../../middlewares/operation/auth.middleware.js";

const inwardRouter = express.Router();

inwardRouter.post("/CreateInward", authenticateUserMiddleware, createInwardController);
inwardRouter.get("/GetAllInwardRecord", authenticateUserMiddleware, authorizationmidleware("MANAGER", "SUPERVISOR"), getAllInwardRecordController);

export default inwardRouter;
