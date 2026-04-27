import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux"
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import images from "../../assets/ProductsImages";
import axios from "../../services/axiosInstance"

const ProductCard = ({ product }) => {
  const wishlistItems = useSelector(state => state.wishlist.items)

  const isWishlisted = wishlistItems.find(
    p => p._id === product._id
  )
  const dispatch = useDispatch();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden group relative"
    >
      <button
        onClick={async () => {

          dispatch(toggleWishlist(product))

          try {
            await axios.post(`/wishlist/${product._id}`)
          } catch (error) {
            console.error(error)
          }

        }}
        className="absolute top-3 right-3 p-2 rounded-full shadow bg-white hover:scale-110 transition"
      >
        <Heart
          size={18}
          className={isWishlisted ? "text-red-500 fill-red-500" : "text-gray-600"}
        />
      </button>

      <div className="flex justify-center">
        <img
          // src={product.images?.[0] || product.image}
          src={images[product.image] || images[product.image[0]]}
          alt={product.name}
          className="max-h-60 w-auto object-contain"
        />
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg truncate">
          {product.name}
        </h3>

        <p className="text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-primary font-bold text-xl">
            ₹{product.price}
          </span>

          <Link
            to={`/product/${product._id}`}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            View
          </Link>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          dispatch(addToCart(product._id));
          setCartUpdated(true);
          setTimeout(() => setCartUpdated(false), 400);
        }}
        className="bg-primary text-white px-4 py-2 rounded-lg"
      >
        Add to Cart
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;