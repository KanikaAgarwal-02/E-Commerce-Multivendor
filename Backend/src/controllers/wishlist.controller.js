import Wishlist from "../models/Wishlist.js";

export const getWishlist = async (req, res) => {
  try {

    const wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate("products")

    res.json({
      products: wishlist?.products || []
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


export const toggleWishlist = async (req, res) => {
  try {

    const { productId } = req.params

    let wishlist = await Wishlist.findOne({
      user: req.user._id
    })

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        products: [productId]
      })
    } else {

      const exists = wishlist.products.includes(productId)

      if (exists) {
        wishlist.products = wishlist.products.filter(
          p => p.toString() !== productId
        )
      } else {
        wishlist.products.push(productId)
      }

      await wishlist.save()
    }

    res.json({ success: true })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}