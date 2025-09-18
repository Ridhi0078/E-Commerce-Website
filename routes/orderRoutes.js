// routes/orderRoutes.js
import express from "express";
import { requireSignIn
 } from "../middlewares/authMiddleware.js";
 import { isAdmin } from "../middlewares/authMiddleware.js";
import { createOrderController } from "../controllers/orderController.js";
import { getAllOrdersController } from "../controllers/orderController.js";
import { orderStatusController } from "../controllers/orderController.js";
const router = express.Router();

router.post("/create", requireSignIn, createOrderController);
router.get("/all-orders", requireSignIn, isAdmin, getAllOrdersController);
router.put("/order-status/:orderId", requireSignIn, isAdmin, orderStatusController);
export default router;
