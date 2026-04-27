import { useEffect, useState } from "react"
import axios from "../../services/axiosInstance"
import { Package, ShoppingCart, Users, IndianRupee } from "lucide-react"
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts"
import {
  BarChart, Bar,
  PieChart, Pie, Cell,
  Legend
} from "recharts"
import images from "../../assets/ProductsImages"

const AdminDashboard = () => {

  const [recentOrders, setRecentOrders] = useState([])
  const [topProducts, setTopProducts] = useState([])

  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0
  })

  const fetchStats = async () => {
    try {
      const { data } = await axios.get("/admin/dashboard")
      setStats(data)
    } catch (error) {
      console.log("Stats Error:", error)
    }
  }

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/admin/orders")
      setRecentOrders(data.slice(0, 5))
    } catch (error) {
      console.log("Orders Error:", error)
    }
  }

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/products")
      setTopProducts(data.products?.slice(0, 5) || [])
    } catch (error) {
      console.log("Products Error:", error)
    }
  }

  useEffect(() => {
    fetchStats()
    fetchOrders()
    fetchProducts()
  }, [])

  const chartData = recentOrders.map(o => ({
    name: o._id?.slice(-4),
    revenue: o.totalPrice
  }))

  // 🔹 Orders Count Chart
  const ordersChartData = recentOrders.map(o => ({
    name: o._id?.slice(-4), // X-axis
    items: o.items?.length || 0 // Y-axis
  }))

  // 🔹 Category Distribution
  const categoryDataMap = {}
  topProducts.forEach(p => {
    const cat = p.category?.name || "other"
    categoryDataMap[cat] = (categoryDataMap[cat] || 0) + 1
  })

  const categoryData = Object.keys(categoryDataMap).map(key => ({
    name: key,
    value: categoryDataMap[key]
  }))

  // 🔹 Stock Distribution
  const stockData = [
    {
      name: "Low Stock (<5)",
      value: topProducts.filter(p => p.stock < 5).length
    },
    {
      name: "Healthy Stock",
      value: topProducts.filter(p => p.stock >= 5).length
    }
  ]


  return (
    <div className="p-8 min-h-screen bg-linear-to-br from-[#f8fafc] via-white to-[#eef2ff]">

  {/* HEADER */}
  <div className="mb-12 animate-[fadeIn_.6s_ease]">
    <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">
      Dashboard
    </h1>
    <p className="text-gray-500 text-sm mt-1">
      Welcome back — here’s your store performance
    </p>

    <div className="w-24 h`-[3px] bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full mt-3"></div>
  </div>

  {/* 🔹 STATS */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-14">

    {[
      { label: "Revenue", value: `₹${stats.revenue}`, icon: <IndianRupee size={18} /> },
      { label: "Products", value: stats.products, icon: <Package size={18} /> },
      { label: "Orders", value: stats.orders, icon: <ShoppingCart size={18} /> },
      { label: "Users", value: stats.users, icon: <Users size={18} /> }
    ].map((card, i) => (
      <div
        key={i}
        className="
        relative rounded-2xl p-6
        bg-white/70 backdrop-blur-xl
        border border-white/40
        shadow-[0_8px_30px_rgba(0,0,0,0.06)]
        hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)]
        transition-all duration-300
        hover:-translate-y-1
        group overflow-hidden
      "
      >

        {/* animated glow */}
        <div className="
          absolute inset-0 opacity-0 group-hover:opacity-100
          transition duration-500
          bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10
        " />

        <div className="flex justify-between items-center mb-4 relative z-10">
          <p className="text-sm text-gray-500 font-medium">
            {card.label}
          </p>

          <div className="
            p-2 rounded-xl bg-linear-to-br from-indigo-50 to-purple-50
            text-indigo-600
            group-hover:scale-110 transition
          ">
            {card.icon}
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 relative z-10">
          {card.value}
        </h2>
      </div>
    ))}

  </div>

  {/* 🔹 REVENUE CHART */}
  <div className="
    bg-white/70 backdrop-blur-xl
    rounded-2xl p-6 mb-14
    border border-white/40
    shadow-[0_8px_30px_rgba(0,0,0,0.05)]
    animate-[fadeIn_.8s_ease]
  ">

    <div className="flex items-center justify-between mb-6">
      <h2 className="text-lg font-semibold text-gray-800">
        Revenue Trends
      </h2>

      <div className="w-16 h`-[3px] bg-linear-to-r from-indigo-500 to-purple-500 rounded"></div>
    </div>

    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={chartData}>

        <defs>
          <linearGradient id="appleGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4}/>
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>

        <CartesianGrid stroke="#e5e7eb" vertical={false} />

        <XAxis dataKey="name" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" />

        <Tooltip
          contentStyle={{
            borderRadius: "14px",
            border: "1px solid #e5e7eb",
            backdropFilter: "blur(10px)"
          }}
        />

        <Line
          type="monotone"
          dataKey="revenue"
          stroke="#6366f1"
          strokeWidth={3}
          dot={{ r: 0 }}
          activeDot={{ r: 6 }}
          fill="url(#appleGradient)"
          isAnimationActive={true}
          animationDuration={1200}
        />

      </LineChart>
    </ResponsiveContainer>

  </div>

  {/* 🔹 ANALYTICS */}
  <div className="grid md:grid-cols-2 gap-6 mb-14">

    {/* BAR */}
    <div className="apple-card">
      <h2 className="apple-title">Orders vs Items</h2>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={ordersChartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="items" fill="#6366f1" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* PIE */}
    <div className="apple-card">
      <h2 className="apple-title">Categories</h2>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            outerRadius={90}
            innerRadius={45}
          >
            {categoryData.map((entry, index) => (
              <Cell key={index} fill={["#6366f1","#8b5cf6","#ec4899","#10b981"][index % 4]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>

  </div>

  {/* 🔹 LISTS */}
  <div className="grid md:grid-cols-2 gap-6">

    {/* ORDERS */}
    <div className="apple-card">
      <h2 className="apple-title">Recent Orders</h2>

      {recentOrders.map(order => (
        <div
          key={order._id}
          className="flex justify-between items-center p-3 rounded-xl
          hover:bg-indigo-50/50 transition hover:scale-[1.02]"
        >
          <div className="flex items-center gap-3">
            <div className="w-1 h-10 bg-linear-to-b from-indigo-500 to-purple-500 rounded-full"></div>

            <div>
              <p className="text-sm font-medium">
                #{order._id.slice(-5)}
              </p>
              <p className="text-xs text-gray-500">
                {order.items?.length} items
              </p>
            </div>
          </div>

          <p className="text-indigo-600 font-semibold">
            ₹{order.totalPrice}
          </p>
        </div>
      ))}

    </div>

    {/* PRODUCTS */}
    <div className="apple-card">
      <h2 className="apple-title">Top Products</h2>

      {topProducts.map(p => (
        <div
          key={p._id}
          className="flex items-center gap-4 p-3 rounded-xl
          hover:bg-purple-50/50 transition hover:scale-[1.02]"
        >
          <div className="w-12 h-12 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl flex items-center justify-center">
            <img src={images[p.image]} className="w-8 h-8"/>
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium">{p.name}</p>
            <p className="text-xs text-gray-500">₹{p.price}</p>
          </div>
        </div>
      ))}

    </div>

  </div>

</div>
  )
}

export default AdminDashboard