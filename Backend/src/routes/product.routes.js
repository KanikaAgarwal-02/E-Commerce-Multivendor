import express from "express"

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller.js"

import { protect } from "../middleware/auth.middleware.js"
import { isAdmin } from "../middleware/role.middleware.js"

const router = express.Router()



router.get("/", getProducts)

router.get("/:id", getProductById)



router.post("/", protect, isAdmin, createProduct)

router.put("/:id", protect, isAdmin, updateProduct)

router.delete("/:id", protect, isAdmin, deleteProduct)



export default router