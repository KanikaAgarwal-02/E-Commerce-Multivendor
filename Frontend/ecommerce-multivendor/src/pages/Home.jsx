import ProductGrid from "../components/product/ProductGrid"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"

import hero from "../assets/home/hero.jpeg"
import electronics from "../assets/home/electronics.jpeg"
import fashion from "../assets/home/fashion.jpeg"
import homeImg from "../assets/home/home.jpeg"
import beauty from "../assets/home/beauty.jpeg"
import sale from "../assets/home/sale-banner.jpeg"

function Home() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO */}
      <section className="bg-linear-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-bold text-gray-800 leading-tight">
              Discover Amazing Products
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              Multi-vendor marketplace with best deals & fast delivery
            </p>

            <Link to="/products">
              <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-indigo-700">
                Shop Now
              </button>
            </Link>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            src={hero}
            className="w-full"
          />

        </div>
      </section>


      {/* CATEGORIES */}
      <section className="container mx-auto px-6 py-16">

        <h2 className="text-3xl font-semibold mb-10 text-center text-gray-800">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <Link to="/products?category=electronics">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
              <img src={electronics} className="h-24 mx-auto mb-4"/>
              <h3 className="font-semibold">Electronics</h3>
            </div>
          </Link>

          <Link to="/products?category=fashion">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
              <img src={fashion} className="h-24 mx-auto mb-4"/>
              <h3 className="font-semibold">Fashion</h3>
            </div>
          </Link>

          <Link to="/products?category=home">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
              <img src={homeImg} className="h-24 mx-auto mb-4"/>
              <h3 className="font-semibold">Home</h3>
            </div>
          </Link>

          <Link to="/products?category=beauty">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
              <img src={beauty} className="h-24 mx-auto mb-4"/>
              <h3 className="font-semibold">Beauty</h3>
            </div>
          </Link>

        </div>

      </section>


      {/* FEATURED */}
      <section className="container mx-auto px-6 pb-16">

        <h2 className="text-3xl font-semibold mb-10 text-center text-gray-800">
          Featured Products
        </h2>

        <ProductGrid isHome />

      </section>


      {/* SALE BANNER */}
      <section className="container mx-auto px-6 pb-16">

        <div className="rounded-2xl overflow-hidden shadow">
          <img src={sale} className="w-full"/>
        </div>

      </section>


      {/* TRUST */}
      <section className="container mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-semibold text-lg">
              Free Shipping
            </h3>
            <p className="text-gray-500 mt-2">
              On orders above ₹999
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-semibold text-lg">
              Secure Payment
            </h3>
            <p className="text-gray-500 mt-2">
              100% secure payments
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-semibold text-lg">
              Fast Delivery
            </h3>
            <p className="text-gray-500 mt-2">
              3-5 days delivery
            </p>
          </div>

        </div>

      </section>

    </div>
  )
}

export default Home