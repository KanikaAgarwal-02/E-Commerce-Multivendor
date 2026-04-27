import express from "express"
import { protect } from "../middleware/auth.middleware.js"
import {
  getWishlist,
  toggleWishlist
} from "../controllers/wishlist.controller.js"

const router = express.Router()

router.get("/", protect, getWishlist)
router.post("/:productId", protect, toggleWishlist)

export default router