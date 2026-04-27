import { useSelector, useDispatch } from "react-redux"
import { removeFromCartThunk } from "../features/cart/cartSlice"
import Button from "../components/ui/Button"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import images from "../assets/ProductsImages"
import { updateCartItem } from "../features/cart/cartSlice"

function Cart() {
  const { items } = useSelector(state => state.cart)

  const total = items.reduce(
    (acc, item) =>
      acc + (item?.product?.price || 0) * (item?.quantity || 0),
    0
  );

  const dispatch = useDispatch()

  const increaseQty = (item) => {
    dispatch(updateCartItem({
      productId: item.product?._id || item._id,
      quantity: item.quantity + 1
    }));
  };

  const decreaseQty = (item) => {
    if (item.quantity === 1) {
      dispatch(removeFromCartThunk(item.product?._id || item._id));
    } else {
      dispatch(updateCartItem({
        productId: item.product?._id || item._id,
        quantity: item.quantity - 1
      }));
    }
  };

  return (
    <div className="bg-linear-to-br from-gray-50 via-white to-gray-100 min-h-screen py-12 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-gray-800 tracking-tight">
          Your Cart
        </h2>

        {/* EMPTY */}
        {items.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-md p-12 rounded-3xl shadow-md text-center"
          >
            <p className="text-gray-500 text-lg">
              Your cart is empty 🛒
            </p>

            <Link to="/products">
              <button className="mt-6 bg-linear-to-r from-indigo-500 to-purple-500 
              text-white px-8 py-3 rounded-xl shadow hover:scale-105 transition">
                Continue Shopping
              </button>
            </Link>
          </motion.div>
        )}

        <div className="grid md:grid-cols-3 gap-10">

          {/* 🛒 ITEMS */}
          <div className="md:col-span-2 space-y-6">

            {items.map((item, index) => (

              <motion.div
                key={item?._id || item?.product?._id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-md hover:shadow-lg transition flex gap-5"
              >

                {/* IMAGE */}
                <div className="bg-gray-100 p-3 rounded-xl">
                  <Link to={`/product/${item?.product?._id || item?._id}`}>
                    <img
                      src={images[item?.product?.image]}
                      className="w-20 h-20 object-contain cursor-pointer hover:scale-105 transition"
                    />
                  </Link>
                </div>

                {/* DETAILS */}
                <div className="flex-1 flex flex-col justify-between">

                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {item?.product?.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      ₹{item?.product?.price} × {item?.quantity}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Subtotal: ₹
                      {(item?.product?.price || 0) *
                        (item?.quantity || 0)}
                    </p>
                  </div>

                  {/* 🔥 CONTROLS */}
                  <div className="flex items-center justify-between mt-4">

                    {/* QTY */}
                    <div className="flex items-center gap-3 bg-gray-100 px-3 py-1.5 rounded-full">

                      <button
                        onClick={() => decreaseQty(item)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-50"
                      >
                        -
                      </button>

                      <span className="font-semibold text-sm w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-50"
                      >
                        +
                      </button>

                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() =>
                        dispatch(removeFromCartThunk(item.product?._id || item._id))
                      }
                      className="text-sm text-red-500 hover:underline"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>

          {/* 💳 SUMMARY */}
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-md h-fit sticky top-24"
            >

              <h3 className="text-lg font-semibold mb-5 text-gray-800">
                Order Summary
              </h3>

              <div className="space-y-3 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Items</span>
                  <span>{items.length}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-500">Free</span>
                </div>

                <div className="pt-3 flex justify-between font-semibold text-lg text-gray-800">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

              </div>

              <Link to="/checkout">
                <Button className="w-full mt-6 bg-linear-to-r from-indigo-500 to-purple-500 
                text-white py-3 rounded-xl shadow-lg hover:shadow-xl 
                hover:scale-[1.03] active:scale-[0.97] transition-all duration-300">
                  Proceed to Checkout
                </Button>
              </Link>

            </motion.div>
          )}

        </div>

      </div>

    </div>
  )
}

export default Cart