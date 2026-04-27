import jwt from "jsonwebtoken";
import User from "../models/User.js";

const adminMiddleware = async (req, res, next) => {
    try {

        const token = req.headers.authorization?.split(" ")[1]

        if (!token) {
            return res.status(401).json({ message: "Token missing" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id)

        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Admin access required" })
        }

        req.user = user
        next()

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export default adminMiddleware;