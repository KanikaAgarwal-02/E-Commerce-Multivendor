import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createOrderThunk } from "../features/order/orderSlice"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom";
import { clearCart } from "../features/cart/cartSlice"
import { addNotification } from "../features/notification/notificationSlice"

function Checkout() {

  const [showSuccess, setShowSuccess] = useState(false) // ✅ FIXED
  const dispatch = useDispatch()
  const { items } = useSelector((state) => state.cart)

  const subtotal = items.reduce(
    (acc, item) =>
      acc + (item?.product?.price || 0) * (item?.quantity || 0),
    0
  )

  const shipping = 9
  const finalTotal = subtotal + shipping
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [loading, setLoading] = useState(false)


  const placeOrder = async () => {
  const result = await dispatch(createOrderThunk({
    amount: finalTotal * 100,
    shippingAddress: "Default Address"
  }))

  if (result.meta.requestStatus === "fulfilled") {

    dispatch(clearCart())

    // 🔔 YAHA ADD KARNA HAI
    dispatch(addNotification("Your order has been placed successfully 🎉"))

    setShowSuccess(true)

  } else {
    console.error("Order failed")
  }
}

  const handlePayment = async () => {
  setLoading(true)

  setTimeout(async () => {

    await placeOrder() // 🔥 yaha logic handle ho raha

    setLoading(false)

  }, 1500)
}

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 py-12 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-gray-800">
          Checkout
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* 🧾 ORDER SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-fit"
          >
            <h3 className="text-lg font-semibold mb-5 text-gray-800">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Handling Fee</span>
                <span>₹{shipping}</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-semibold text-lg text-gray-800">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>

            </div>

          </motion.div>

          {/* 💳 PAYMENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >

            <h3 className="text-lg font-semibold mb-5 text-gray-800">
              Payment Method
            </h3>

            <div className="space-y-4">

              {["cod", "upi", "card"].map(method => (
                <label
                  key={method}
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition
                  ${paymentMethod === method
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:bg-gray-50"
                    }`}
                >
                  <input
                    type="radio"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="font-medium text-gray-700 capitalize">
                    {method === "cod"
                      ? "Cash on Delivery"
                      : method === "upi"
                        ? "UPI"
                        : "Credit / Debit Card"}
                  </span>
                </label>
              ))}

            </div>

            {paymentMethod === "card" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-5 grid grid-cols-2 gap-4"
              >
                <input
                  placeholder="Card Number"
                  className="border p-3 rounded-xl col-span-2"
                />
                <input
                  placeholder="Expiry"
                  className="border p-3 rounded-xl"
                />
                <input
                  placeholder="CVV"
                  className="border p-3 rounded-xl"
                />
              </motion.div>
            )}

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handlePayment}
              disabled={loading}
              className="w-full mt-6 py-3 rounded-xl 
              bg-linear-to-r from-green-500 to-emerald-500 
              text-white font-semibold"
            >
              {loading ? "Processing Payment..." : "Place Order"}
            </motion.button>

          </motion.div>

        </div>
      </div>

      {/* ✅ SUCCESS MODAL */}
      <AnimatePresence>
        
        {showSuccess && (
          <>
          
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 backdrop-blur-md bg-black/30 z-40"
            />
            

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
bg-white rounded-3xl p-8 w`-[350px] text-center shadow-2xl z-50"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-3xl">✓</span>
              </div>

              <h2 className="text-xl font-semibold mb-2">
                Payment Successful
              </h2>

              <p className="text-gray-500 mb-6">
                Your order has been placed successfully.
              </p>

              <button
                onClick={() => {
                  setShowSuccess(false)
                  navigate("/my-orders")
                }}
                className="w-full py-3 rounded-xl bg-linear-to-r from-indigo-500 to-purple-500 text-white font-medium"
              >
                Continue Shopping
              </button>
              
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  )
}

export default Checkout