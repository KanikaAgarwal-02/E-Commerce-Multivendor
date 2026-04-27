import { useEffect, useState } from "react"
import axios from "../../services/axiosInstance"

function Orders() {

  const [orders, setOrders] = useState([])

  useEffect(() => {
    axios.get("/admin/orders")
      .then(res => setOrders(res.data))
  }, [])

  return (

    <div className="p-8 min-h-screen bg-linear-to-br from-gray-50 via-white to-indigo-50 animate-[fadeIn_.4s_ease]">

      {/* HEADER */}
      <div className="mb-10 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-semibold text-gray-800 tracking-tight">
            Orders
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Manage and track customer orders
          </p>

          {/* accent line */}
          <div className="w-14 h-1 mt-2 rounded-full bg-linear-to-r from-indigo-500 to-purple-500"></div>
        </div>

      </div>


      {/* TABLE CARD */}
      <div className="
        bg-white/70 backdrop-blur-xl 
        rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] 
        border border-white/40 overflow-hidden
      ">

        <table className="w-full">

          {/* HEADER */}
          <thead className="
            bg-linear-to-r from-indigo-50 via-purple-50 to-indigo-50 
            border-b
          ">
            <tr className="text-left text-sm font-semibold text-gray-700">

              <th className="p-5 tracking-wide">Order ID</th>
              <th className="p-5 tracking-wide">Customer</th>
              <th className="p-5 tracking-wide">Total</th>
              <th className="p-5 tracking-wide">Status</th>

            </tr>
          </thead>


          {/* BODY */}
          <tbody className="text-[15px] text-gray-700">

            {orders?.map(order => (

              <tr
                key={order._id}
                className="
                  border-b last:border-none 
                  hover:bg-indigo-50/40 
                  transition-all duration-200
                "
              >

                {/* ORDER ID */}
                <td className="p-5 font-semibold text-gray-800">
                  #{order._id.slice(-6)}
                </td>


                {/* CUSTOMER */}
                <td className="p-5">

                  <div className="flex items-center gap-3">

                    <div className="
                      w-10 h-10 rounded-full 
                      bg-linear-to-r from-indigo-500 to-purple-500 
                      text-white flex items-center justify-center 
                      text-sm font-semibold shadow-md
                      transition-transform duration-200 hover:scale-105
                    ">
                      {order.user?.name?.charAt(0)}
                    </div>

                    <span className="text-sm font-medium text-gray-700">
                      {order.user?.name}
                    </span>

                  </div>

                </td>


                {/* TOTAL */}
                <td className="p-5 font-semibold text-indigo-600">
                  ₹{order.totalPrice}
                </td>


                {/* STATUS */}
                <td className="p-5">

                  <div className="flex items-center gap-3">

                    {/* SELECT */}
                    <select
                      value={order.orderStatus}
                      onChange={async (e) => {
                        await axios.put(`/admin/orders/${order._id}`, {
                          status: e.target.value
                        })
                        window.location.reload()
                      }}
                      className="
                        text-sm px-3 py-1.5 rounded-lg 
                        border border-gray-200 bg-white
                        shadow-sm
                        focus:outline-none focus:ring-2 focus:ring-indigo-400
                        transition-all duration-200
                        hover:border-indigo-300
                      "
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>


                    {/* STATUS BADGE */}
                    <span className={`
                      px-3 py-1 text-xs font-semibold rounded-full
                      transition-all duration-200

                      ${order.orderStatus === "Delivered" && "bg-green-100 text-green-600"}
                      ${order.orderStatus === "Pending" && "bg-yellow-100 text-yellow-600"}
                      ${order.orderStatus === "Processing" && "bg-blue-100 text-blue-600"}
                      ${order.orderStatus === "Shipped" && "bg-indigo-100 text-indigo-600"}
                      ${order.orderStatus === "Cancelled" && "bg-red-100 text-red-600"}
                    `}>
                      {order.orderStatus}
                    </span>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default Orders