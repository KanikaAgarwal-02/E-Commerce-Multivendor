import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import images from "../../assets/ProductsImages";
import { Link } from "react-router-dom";

const CartDrawer = ({ isOpen, setIsOpen }) => {
  const { items } = useSelector((state) => state.cart);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 🔥 Premium Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 bg-black backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* 🔥 Drawer */}
          <motion.div
            initial={{ x: "110%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "110%", opacity: 0 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 180,
            }}
            className="fixed right-0 top-0 h-full w`-[360px] bg-white/95 backdrop-blur-xl 
            shadow-2xl z-50 p-6 flex flex-col border-l border-gray-200"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 transition text-lg"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 tracking-tight">
              Your Cart
            </h2>

            {/* 🔥 Cart Items */}
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center flex-1 text-gray-400">
                <p className="text-sm">Your cart is empty 🛒</p>
              </div>
            ) : (
              <>
                {/* 🔥 SCROLLABLE ITEMS */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">

                  {items.map((item, index) => (
                    <motion.div
                      key={item?._id || item?.product?._id || index}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition border border-gray-100"
                    >
                      <div className="bg-gray-100 rounded-lg p-2">
                        <img
                          src={images[item?.product?.image]}
                          className="w-14 h-14 object-contain"
                        />
                      </div>

                      <div className="flex-1">
                        <p className="font-medium text-gray-800 line-clamp-1">
                          {item?.product?.name}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          ₹{item?.product?.price}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          Qty: {item?.quantity}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                </div>

                {/* 🔥 Bottom Section */}
                <div className="pt-5 border-t space-y-3">

                  <Link to="/cart" onClick={() => setIsOpen(false)}>
                    <button className="w-full py-3 rounded-xl border border-gray-300 
                    hover:bg-gray-100 transition font-medium my-2.5">
                      View Full Cart
                    </button>
                  </Link>

                  <Link to="/checkout" onClick={() => setIsOpen(false)}>
                    <button className="w-full py-3 rounded-xl 
                    bg-linear-to-r from-indigo-500 to-purple-500 
                    text-white font-semibold shadow-md hover:shadow-lg 
                    hover:scale-[1.02] transition">
                      Proceed to Checkout
                    </button>
                  </Link>

                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;