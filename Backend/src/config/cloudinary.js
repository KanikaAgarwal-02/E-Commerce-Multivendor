import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME || "demo",
  api_key: process.env.CLOUDINARY_KEY || "123456",
  api_secret: process.env.CLOUDINARY_SECRET || "abcdef"
})

export default cloudinary