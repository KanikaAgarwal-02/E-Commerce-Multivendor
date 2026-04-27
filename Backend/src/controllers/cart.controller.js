import Cart from "../models/Cart.js"
import Product from "../models/Product.js"

export const getCart = async (req, res) => {

  try {

    const cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product")

    if (!cart) {
      return res.json({
        success: true,
        items: []
      })
    }

    res.json({
      success: true,
      items: cart.items
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const addToCart = async (req, res) => {

  try {

    const { productId, quantity } = req.body

    const product = await Product.findById(productId)

    if (!product) {

      return res.status(404).json({
        success: false,
        message: "Product not found"
      })

    }

    let cart = await Cart.findOne({ user: req.user._id })

    if (!cart) {

      cart = await Cart.create({
        user: req.user._id,
        items: []
      })

    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    )

    if (itemIndex > -1) {

      cart.items[itemIndex].quantity += quantity || 1

    } else {

      cart.items.push({
        product: productId,
        quantity: quantity || 1
      })

    }

    await cart.save()

    res.json({
      success: true,
      message: "Product added to cart",
      cart
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const updateCartItem = async (req, res) => {

  try {

    const { quantity } = req.body

    const cart = await Cart.findOne({ user: req.user._id })

    const item = cart.items.find(
      item => item.product.toString() === req.params.productId
    )

    if (!item) {

      return res.status(404).json({
        success: false,
        message: "Item not found in cart"
      })

    }

    item.quantity = quantity

    await cart.save()

    res.json({
      success: true,
      cart
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const removeFromCart = async (req, res) => {

  try {

    const cart = await Cart.findOne({ user: req.user._id })

    cart.items = cart.items.filter(
      item => item.product.toString() !== req.params.productId
    )

    await cart.save()

    res.json({
      success: true,
      cart
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const clearCart = async (userId) => {

  await Cart.findOneAndUpdate(
    { user: userId },
    { items: [] }
  )

}