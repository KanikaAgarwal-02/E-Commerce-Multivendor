import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mail } from "lucide-react"
import logo from "../../assets/home/logo.svg";

function Footer() {

  const [activeModal, setActiveModal] = useState(null)
  const [showSnackbar, setShowSnackbar] = useState(false)

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src={logo}
              alt="NexaMart"
              className="h-20 w-auto object-contain opacity-90"
            />
          </div>

          <p className="text-gray-500 text-sm mt-3 leading-relaxed">
            A modern multi-vendor ecommerce platform delivering seamless shopping,
            secure payments, and fast delivery — all in one place.
          </p>
        </div>


        {/* Customer Support */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">
            Customer Support
          </h3>

          <ul className="space-y-2 text-gray-500 text-sm">

            <li
              onClick={() => setActiveModal("help")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Help Center
            </li>

            <li
              onClick={() => setActiveModal("returns")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Returns & Refunds
            </li>

            <li
              onClick={() => setActiveModal("shipping")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Shipping Info
            </li>

            <li
              onClick={() => setActiveModal("faq")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              FAQs
            </li>

          </ul>
        </div>


        {/* Company */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">
            Company
          </h3>

          <ul className="space-y-2 text-gray-500 text-sm">

            <li
              onClick={() => setActiveModal("about")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              About Us
            </li>

            <li
              onClick={() => setActiveModal("careers")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Careers
            </li>

            <li
              onClick={() => setActiveModal("privacy")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Privacy Policy
            </li>

            <li
              onClick={() => setActiveModal("terms")}
              className="hover:text-indigo-600 cursor-pointer transition"
            >
              Terms & Conditions
            </li>

          </ul>
        </div>


        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">
            Stay Updated
          </h3>

          <p className="text-gray-500 text-sm mb-4">
            Get latest deals & offers directly in your inbox
          </p>

          <div className="flex items-center bg-white border rounded-xl overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 outline-none text-sm"
            />
            <button
              onClick={() => {
                setShowSnackbar(true)

                setTimeout(() => {
                  setShowSnackbar(false)
                }, 2500)
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full 
             bg-indigo-50 text-indigo-600 
             hover:bg-indigo-100 hover:scale-105 
             transition duration-300"
            >
              <Mail size={18} />
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-5">

            <div className="w-9 h-9 bg-white border rounded-lg flex items-center justify-center cursor-pointer hover:bg-indigo-50 transition">
              f
            </div>

            <div className="w-9 h-9 bg-white border rounded-lg flex items-center justify-center cursor-pointer hover:bg-indigo-50 transition">
              in
            </div>

            <div className="w-9 h-9 bg-white border rounded-lg flex items-center justify-center cursor-pointer hover:bg-indigo-50 transition">
              ig
            </div>

          </div>

        </div>

      </div>


      {/* BOTTOM */}
      <div className="border-t border-gray-200 text-center py-5 text-gray-500 text-sm">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </div>


      {/* 🔥 MODAL */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* Background Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              onClick={() => setActiveModal(null)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.35 }}
              className="relative bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-lg z-50"
            >

              {/* Close */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black"
              >
                ✕
              </button>

              {/* CONTENT */}

              {activeModal === "about" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">About Us</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Multi-vendor ecommerce platform</li>
                    <li>Wide range of quality products</li>
                    <li>Secure payments & fast delivery</li>
                    <li>Trusted by thousands of users</li>
                  </ul>
                </>
              )}

              {activeModal === "faq" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">FAQs</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>How to place an order?</li>
                    <li>What payment methods are available?</li>
                    <li>How to track my order?</li>
                    <li>How to request refund?</li>
                  </ul>
                </>
              )}

              {activeModal === "shipping" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Shipping Info</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Delivery within 3-5 days</li>
                    <li>Free shipping above ₹999</li>
                    <li>Live order tracking available</li>
                  </ul>
                </>
              )}

              {activeModal === "returns" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Returns & Refunds</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>7-day easy return policy</li>
                    <li>Refund within 5 business days</li>
                    <li>Easy replacement process</li>
                  </ul>
                </>
              )}

              {activeModal === "help" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Help Center</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>24/7 customer support</li>
                    <li>Email & chat assistance</li>
                    <li>Quick issue resolution</li>
                  </ul>
                </>
              )}

              {activeModal === "careers" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Careers</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Work with innovative team</li>
                    <li>Growth-focused environment</li>
                    <li>Flexible work culture</li>
                  </ul>
                </>
              )}

              {activeModal === "privacy" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Privacy Policy</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Your data is secure & encrypted</li>
                    <li>No third-party misuse</li>
                    <li>Transparent policies</li>
                  </ul>
                </>
              )}

              {activeModal === "terms" && (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-indigo-600">Terms & Conditions</h2>
                  <ul className="list-disc pl-5 space-y-2 text-gray-600">
                    <li>Fair usage policy</li>
                    <li>Secure transactions</li>
                    <li>User responsibility guidelines</li>
                  </ul>
                </>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSnackbar && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg text-sm flex items-center gap-2">
              ✉️ Mail sent successfully!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </footer>
  )
}

export default Footer