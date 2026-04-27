import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";
import images from "../assets/ProductsImages";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCartThunk, updateCartItem } from "../features/cart/cartSlice";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  // const { items } = useSelector(state => state.cart);
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedStorage, setSelectedStorage] = useState("");

  // const existingItem = product
  //   ? items.find(
  //     (item) =>
  //       (item.product?._id || item._id) === product._id
  //   )
  //   : null;


  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const { data } = await axiosInstance.get(`/products/${id}`);
    setProduct(data.product || data);
  };

 const cartItem = product
  ? items.find(
      (item) =>
        (item.product?._id || item._id)?.toString() === product._id.toString()
    )
  : null;

  const quantity = cartItem?.quantity || 0;
  const isInCart = quantity > 0;

  if (!product) return <div className="p-10">Loading...</div>;

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product._id,
      quantity: 1
    }));
  };

  const increaseQty = () => {
    if (quantity >= product.stock) return;

    dispatch(updateCartItem({
      productId: product._id,
      quantity: quantity + 1
    }));
  };

  const decreaseQty = () => {
    if (quantity === 1) {
      dispatch(removeFromCartThunk(product._id));
    } else {
      dispatch(updateCartItem({
        productId: product._id,
        quantity: quantity - 1
      }));
    }
  };

  const handleBuyNow = () => {
    if (!cartItem) {
      dispatch(addToCart({
        productId: product._id,
        quantity: 1
      }));
    }
    navigate("/cart");
  };

  return (
    <div className="bg-linear-to-br from-gray-50 via-white to-gray-100 min-h-screen py-10 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* 🔥 IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-3xl shadow-md border border-gray-100"
        >
          <div className="bg-gray-50 rounded-2xl p-6 flex justify-center">
            <img
              src={images[product.image]}
              className="w-full h`-[420px] object-contain hover:scale-105 transition duration-300"
              alt={product.name}
            />
          </div>
        </motion.div>

        {/* 🔥 DETAILS SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
        >

          {/* TITLE */}
          <h1 className="text-3xl font-bold text-gray-800">
            {product.name}
          </h1>

          {/* PRICE */}
          <p className="text-3xl font-bold text-indigo-600 mt-3">
            ₹{product.price}
          </p>

          {/* DELIVERY */}
          <p className="text-green-600 mt-2 font-medium">
            ✔ Free Delivery | 2-Day Express Available
          </p>

          {/* DESCRIPTION */}
          <p className="text-gray-600 mt-5 leading-relaxed">
            {product.description}
          </p>

          {/* 🔥 OFFERS BOX */}
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 space-y-2">
            <p className="font-semibold text-green-700">Available Offers</p>
            <ul className="text-sm text-gray-600 list-disc ml-5">
              <li>10% Instant Discount on Credit Cards</li>
              <li>Buy 2 Get 1 Free (Limited Time)</li>
              <li>Extra ₹200 off on orders above ₹2000</li>
            </ul>
          </div>

          {/* 🔥 TRUST BADGES */}
          <div className="flex gap-4 mt-6 text-sm text-gray-600">
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              🔒 Secure Payment
            </span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              ↩ Easy Returns
            </span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              ⭐ Top Quality
            </span>
          </div>

          {/* 🔥 BUTTON SECTION */}
          <div className="mt-10 flex gap-4 items-center">

            {!isInCart ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`px-8 py-3 rounded-xl text-white font-semibold shadow-md
                ${product.stock === 0
                    ? "bg-gray-400"
                    : "bg-linear-to-r from-indigo-500 to-purple-500"}
                `}
              >
                Add to Cart
              </motion.button>
            ) : (
              <div className="flex flex-col">

                <div className="flex items-center gap-4 border px-5 py-2 rounded-xl bg-white shadow-sm">

                  <button
                    onClick={decreaseQty}
                    className="text-xl font-bold px-3"
                  >
                    -
                  </button>

                  <span className="text-lg font-semibold">
                    {quantity}
                  </span>

                  <button
                    onClick={increaseQty}
                    disabled={quantity >= product.stock}
                    className={`text-xl font-bold px-3 
                      ${quantity >= product.stock ? "opacity-50" : ""}`}
                  >
                    +
                  </button>
                </div>

                {quantity >= product.stock && product.stock > 0 && (
                  <p className="text-red-500 text-sm mt-2">
                    Out of Stock
                  </p>
                )}

              </div>
            )}

            {/* BUY NOW */}
            <motion.button
              onClick={handleBuyNow}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              className="border border-gray-300 hover:border-indigo-400 px-8 py-3 rounded-xl font-medium transition"
            // className="border border-indigo-500 text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50"
            >
              Buy Now
            </motion.button>

          </div>

          {/* 🔥 LOW STOCK */}
          {product.stock > 0 && product.stock <= 5 && (
            <p className="text-orange-500 mt-4 font-medium">
              Hurry! Only {product.stock} left in stock
            </p>
          )}

        </motion.div>
      </div>

      {/* 🔥 EXTRA INFO SECTION */}
      <div className="max-w-7xl mx-auto mt-16 grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h3 className="font-semibold mb-2">🚚 Fast Delivery</h3>
          <p className="text-sm text-gray-500">
            Get your product delivered within 2 days with express shipping.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h3 className="font-semibold mb-2">💳 Secure Payment</h3>
          <p className="text-sm text-gray-500">
            Multiple payment options with 100% secure transactions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h3 className="font-semibold mb-2">🔁 Easy Returns</h3>
          <p className="text-sm text-gray-500">
            7-day easy return & replacement policy.
          </p>
        </div>

      </div>

    </div>
  );
};

export default ProductDetail;