import { useEffect, useState } from "react"
import axiosInstance from "../services/axiosInstance"
import images from "../assets/ProductsImages"
import { motion } from "framer-motion"

const MyOrders = () => {

  const [orders, setOrders] = useState([])

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const { data } = await axiosInstance.get("/orders/my")
      setOrders(data.orders)
    } catch (error) {
      console.log(error)
    }
  }

  if (!orders.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-white to-gray-100">
        <div className="text-center bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">
            No Orders Found
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            You haven't placed any orders yet 🛒
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 py-12 px-4">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <h2 className="text-3xl font-bold mb-10 text-gray-800 tracking-tight">
          My Orders
        </h2>

        <div className="space-y-10">

          {orders.map((order, index) => (

            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-6 hover:shadow-xl transition"
            >

              {/* 🔥 HEADER */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">

                <div>
                  <p className="font-semibold text-gray-800">
                    Order ID: #{order._id.slice(-6).toUpperCase()}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="mt-3 md:mt-0 text-left md:text-right">

                  <p className="font-bold text-xl text-indigo-600">
                    ₹{order.totalPrice}
                  </p>

                  <span className={`inline-block mt-1 text-xs px-3 py-1 rounded-full font-medium
                    ${order.orderStatus === "Processing"
                      ? "bg-yellow-100 text-yellow-600"
                      : order.orderStatus === "Delivered"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.orderStatus}
                  </span>

                </div>

              </div>

              {/* 🔥 ITEMS GRID (NO LINES — CARD STYLE) */}
              <div className="grid sm:grid-cols-2 gap-5">

                {order.items.map((item, i) => {

                  const product = item.product || {}

                  return (
                    <motion.div
                      key={item._id || i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition flex gap-4 items-center"
                    >

                      {/* IMAGE */}
                      <div className="bg-gray-100 p-3 rounded-xl">
                        <img
                          src={images[product?.image]}
                          className="w-16 h-16 object-contain"
                          alt={product?.name}
                        />
                      </div>

                      {/* INFO */}
                      <div className="flex-1">

                        <p className="font-semibold text-gray-800">
                          {product?.name || "Product"}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          Qty: {item.quantity} • ₹{item.price}
                        </p>

                        {/* MINI TAGS */}
                        <div className="flex gap-2 mt-2 text-xs">
                          <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full">
                            Fast Delivery
                          </span>
                          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                            Secure
                          </span>
                        </div>

                      </div>

                      {/* PRICE */}
                      <div className="font-bold text-gray-800">
                        ₹{item.price * item.quantity}
                      </div>

                    </motion.div>
                  )
                })}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default MyOrders