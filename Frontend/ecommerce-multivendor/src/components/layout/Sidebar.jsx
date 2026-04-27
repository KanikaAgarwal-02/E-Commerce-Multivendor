import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users
} from "lucide-react"

const Sidebar = () => {

  const location = useLocation()

  const menu = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard"
    },
    {
      name: "Products",
      icon: Package,
      path: "/admin/products"
    },
    {
      name: "Orders",
      icon: ShoppingCart,
      path: "/admin/orders"
    },
    // {
    //   name: "Users",
    //   icon: Users,
    //   path: "/admin/users"
    // }
  ]

  return (
    <div className="w-64 bg-white border-r min-h-screen p-6">

      {/* Logo */}
      <h2 className="text-2xl font-bold text-indigo-600 mb-8">
        MultiVendor Admin
      </h2>

      <nav className="flex flex-col gap-2">

        {menu.map((item) => {

          const Icon = item.icon
          const active = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition
              ${active 
                ? "bg-indigo-50 text-indigo-600 font-medium"
                : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          )

        })}

      </nav>

    </div>
  )
}

export default Sidebar