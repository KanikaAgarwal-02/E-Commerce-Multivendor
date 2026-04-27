import { BrowserRouter as Router } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import AppRoutes from "./routes/AppRoutes"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import CartDrawer from "./components/cart/CartDrawer"

function App() {
  return (
    <Router>
      <Navbar />
      <CartDrawer />
      <AnimatePresence mode="wait">
        <AppRoutes />
      </AnimatePresence>
      <Footer />
    </Router>
  )
}

export default App