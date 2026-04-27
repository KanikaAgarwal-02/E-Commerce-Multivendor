import { Routes, Route, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import axios from "../services/axiosInstance"
import { setWishlist } from "../features/wishlist/wishlistSlice"
import { fetchCart } from "../features/cart/cartSlice"; 

// Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import EditProfile from "../pages/EditProfile";
import ChangePassword from "../pages/ChangePassword";
import MyOrders from "../pages/MyOrders";
import Wishlist from "../pages/Wishlist";
import About from "../pages/About";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import Orders from "../pages/admin/Orders";
import AdminLayout from "../components/layout/AdminLayout"

// Route protection
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";
import PublicRoute from "./PublicRoute";


const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
)

function AppRoutes() {
  const location = useLocation()
  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {

  if (!user) return;

  dispatch(fetchCart()); // ✅ DIRECT CALL

  const loadWishlist = async () => {
    try {
      const { data } = await axios.get("/wishlist");
      dispatch(setWishlist(data.products));
    } catch (error) {
      console.log("wishlist load error");
    }
  };

  loadWishlist();

}, [user]);

  return (
    <Routes location={location} key={location.pathname}>

      <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
      {/* <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
      <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} /> */}
      <Route path="/product/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
      <Route path="/products" element={<PageWrapper><Products /></PageWrapper>} />
      <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />

      <Route path="/login" element={
        <PublicRoute>
          <PageWrapper><Login /></PageWrapper>
        </PublicRoute>
      } />

      <Route path="/register" element={
        <PublicRoute>
          <PageWrapper><Register /></PageWrapper>
        </PublicRoute>
      } />

      <Route path="/cart" element={
        <ProtectedRoute>
          <PageWrapper><Cart /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/checkout" element={
        <ProtectedRoute>
          <PageWrapper><Checkout /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <PageWrapper><Dashboard /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/my-orders" element={
        <ProtectedRoute>
          <PageWrapper><MyOrders /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/wishlist" element={
        <ProtectedRoute>
          <PageWrapper><Wishlist /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/edit-profile" element={
        <ProtectedRoute>
          <PageWrapper><EditProfile /></PageWrapper>
        </ProtectedRoute>
      } />

      <Route path="/change-password" element={
        <ProtectedRoute>
          <PageWrapper><ChangePassword /></PageWrapper>
        </ProtectedRoute>
      } />


      {/* Admin Routes */}
      <Route path="/admin" element={<AdminRoute />}>

        {/* <Route path="" element={<AdminLayout />}> */}

        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<Orders />} />
        {/* <Route path="users"
            element={<PageWrapper><AdminUsers /></PageWrapper>}
          /> */}
        {/* </Route> */}

      </Route>

    </Routes>
  )
}

export default AppRoutes