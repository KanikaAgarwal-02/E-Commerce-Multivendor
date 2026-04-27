import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import morgan from "morgan"

import authRoutes from "./routes/auth.routes.js"
import productRoutes from "./routes/product.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import orderRoutes from "./routes/order.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import wishlistRoutes from "./routes/wishlist.routes.js"

import errorHandler from "./middleware/error.middleware.js"
import rateLimiter from "./middleware/rateLimiter.js"

dotenv.config()

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}))

app.use(express.json())

app.use(morgan("dev"))

app.use(rateLimiter)

app.get("/", (req, res) => {
  res.send("API Running")
})

app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/wishlist", wishlistRoutes)

app.use(errorHandler);

export default app;