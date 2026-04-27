import express from "express"

import {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} from "../controllers/order.controller.js"

import { protect } from "../middleware/auth.middleware.js"
import { isAdmin } from "../middleware/role.middleware.js"

const router = express.Router()



router.post("/", protect, createOrder)



router.get("/my", protect, getUserOrders)



router.get("/:id", protect, getOrderById)



router.get("/", protect, isAdmin, getAllOrders)



// router.put("/:id/status", protect, isAdmin, updateOrderStatus)



export default router