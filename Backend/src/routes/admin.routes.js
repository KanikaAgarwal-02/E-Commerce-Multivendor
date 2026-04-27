import express from "express";
import adminMiddleware from "../middleware/adminMiddleware.js";
import {getAllUsers} from "../controllers/admin.controller.js";
import {deleteUser} from "../controllers/admin.controller.js";
import {getAllOrders} from "../controllers/admin.controller.js";
import {updateOrderStatus} from "../controllers/admin.controller.js";
import {getDashboardStats} from "../controllers/admin.controller.js";

const router = express.Router()

// dashboard
router.get("/dashboard", adminMiddleware, getDashboardStats)

// users
router.get("/users", adminMiddleware, getAllUsers)
router.delete("/users/:id", adminMiddleware, deleteUser)

// orders
router.get("/orders", adminMiddleware, getAllOrders)
router.put("/orders/:id", adminMiddleware, updateOrderStatus)

export default router;