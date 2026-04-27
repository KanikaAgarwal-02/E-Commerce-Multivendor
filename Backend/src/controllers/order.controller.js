import Order from "../models/Order.js"
import Cart from "../models/Cart.js"
import Product from "../models/Product.js"

import { processDummyPayment } from "../services/payment.service.js"



export const createOrder = async (req, res) => {

  try {

    const { shippingAddress } = req.body

    const cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product")

    if (!cart || cart.items.length === 0) {

      return res.status(400).json({
        success: false,
        message: "Cart is empty"
      })

    }

    let totalPrice = 0

    const orderItems = cart.items.map(item => {

      totalPrice += item.product.price * item.quantity

      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      }

    })



    const payment = await processDummyPayment(totalPrice)



    const order = await Order.create({

      user: req.user._id,
      items: orderItems,
      shippingAddress,
      totalPrice,
      paymentId: payment.paymentId,
      paymentStatus: "Paid",
      orderStatus: "Processing"

    })



    cart.items = []
    await cart.save()



    res.status(201).json({
      success: true,
      order
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const getUserOrders = async (req, res) => {

  try {

    const orders = await Order.find({ user: req.user._id })
      .populate("items.product")

    res.json({
      success: true,
      orders
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const getOrderById = async (req, res) => {

  try {

    const order = await Order.findById(req.params.id)
      .populate("items.product")
      .populate("user", "name email")

    if (!order) {

      return res.status(404).json({
        success: false,
        message: "Order not found"
      })

    }

    res.json({
      success: true,
      order
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const getAllOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product")

    res.json({
      success: true,
      orders
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}



export const updateOrderStatus = async (req, res) => {

  try {

    const { status } = req.body

    const order = await Order.findById(req.params.id)

    if (!order) {

      return res.status(404).json({
        success: false,
        message: "Order not found"
      })

    }

    order.orderStatus = status

    await order.save()

    res.json({
      success: true,
      order
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    })

  }

}