import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import CartDrawer from "../cart/CartDrawer";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axiosInstance from "../../services/axiosInstance";
import { setCart } from "../../features/cart/cartSlice";
import UserDropdown from "./UserDropdown";
import logo from "../../assets/home/logo.svg";
import { FaBell } from "react-icons/fa";
import { markAllRead } from "../../features/notification/notificationSlice";

const Navbar = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector(state => state.auth);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartUpdated, setCartUpdated] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { notifications } = useSelector(state => state.notification)
  const [openNotif, setOpenNotif] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    if (!user) return;
    fetchCart();
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await axiosInstance.get("/cart");
      dispatch(setCart(data.items));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

          {/* Logo */}

          <Link to="/" className="flex items-center gap-3">

            <img
              src={logo}
              alt="NexaMart"
              className="h-14 w-auto object-contain scale-105"
            />

            {/* <div className="flex flex-col leading-tight">
              <span className="text-2xl font-bold tracking-tight 
      bg-linear-to-r from-indigo-600 via-purple-600 to-pink-500 
      bg-clip-text text-transparent">
                NexaMart
              </span>

              <span className="text-[11px] italic text-gray-400">
                Next-Gen Shopping Experience
              </span>
            </div> */}

          </Link>


          {/* Links */}
          <div className="hidden md:flex gap-8 text-gray-600 font-medium">
            <Link
              to="/"
              className="hover:text-indigo-600 transition"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="hover:text-indigo-600 transition"
            >
              Products
            </Link>

            <Link
              to="/about"
              className="hover:text-indigo-600 transition"
            >
              About Us
            </Link>

            {/* ✅ Admin Center */}
            {user?.role === "admin" && (
              <Link
                to="/admin/dashboard"
                className="hover:text-indigo-600 transition font-semibold text-indigo-600"
              >
                Admin Center
              </Link>
            )}

          </div>


          {/* Search */}
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                navigate(`/products?search=${e.target.value}`);
              }}
              className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>


          {/* Icons */}
          <div className="flex items-center gap-6">

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <motion.div
                animate={{ scale: cartUpdated ? [1, 1.3, 1] : 1 }}
                transition={{ duration: 0.4 }}
              >
                <FaShoppingCart size={20} className="text-gray-700" />
              </motion.div>

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>


            {/* User */}
            <Link
              to="/dashboard"
              className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <FaUser size={20} className="text-gray-700" />
            </Link>


            <div className="relative">

              <button
                onClick={() => {
                  setOpenNotif(!openNotif)
                  dispatch(markAllRead())
                }}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <FaBell size={20} />
              </button>

              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                  {unreadCount}
                </span>
              )}

              {/* Dropdown */}
              {openNotif && (
                <div className="absolute right-0 mt-3 w-72 bg-white shadow-lg rounded-xl p-4 z-50">

                  <h3 className="font-semibold mb-3">Notifications</h3>

                  {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      No notifications
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {notifications.map(n => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-lg text-sm ${n.read ? "bg-gray-50" : "bg-indigo-50"
                            }`}
                        >
                          <p>{n.message}</p>
                          <span className="text-xs text-gray-400">
                            {n.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

            </div>

            <UserDropdown />

          </div>

        </div>

      </nav>

      <CartDrawer
        isOpen={isCartOpen}
        setIsOpen={setIsCartOpen}
      />
    </>
  );
};

export default Navbar;