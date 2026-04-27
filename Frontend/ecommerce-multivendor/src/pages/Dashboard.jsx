import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { logout } from "../features/auth/authSlice"

function Dashboard() {
  const { user } = useSelector(state => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.name}
          </h2>

          <p className="text-gray-500 mt-2">
            Manage your account and view your activity
          </p>

        </div>


        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Profile Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">
              Profile Info
            </h3>

            <p className="text-gray-600 mb-2">
              <span className="font-medium text-gray-800">Name:</span> {user?.name}
            </p>

            <p className="text-gray-600 mb-2">
              <span className="font-medium text-gray-800">Email:</span> {user?.email}
            </p>

            <p className="text-gray-600">
              <span className="font-medium text-gray-800">Role:</span> {user?.role}
            </p>
          </div>


          {/* Orders Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">
              My Orders
            </h3>

            <p className="text-gray-500">
              View your recent orders and track delivery
            </p>

            <button
              onClick={() => navigate("/my-orders")}
              className="mt-4 text-indigo-600 font-medium"
            >
              View Orders →
            </button>
          </div>


          {/* Wishlist Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-lg mb-4">
              Wishlist
            </h3>

            <p className="text-gray-500">
              Your saved products appear here
            </p>

            <button
              onClick={() => navigate("/wishlist")}
              className="mt-4 text-indigo-600 font-medium"
            >
              View Wishlist →
            </button>
          </div>

        </div>


        {/* Account Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-8">

          <h3 className="font-semibold text-lg mb-4">
            Account Settings
          </h3>

          <div className="flex gap-4 flex-wrap">

            <button
              onClick={() => navigate("/edit-profile")}
              className="border px-5 py-2 rounded-lg hover:border-indigo-400"
            >
              Edit Profile
            </button>

            <button
              onClick={() => navigate("/change-password")}
              className="border px-5 py-2 rounded-lg hover:border-indigo-400"
            >
              Change Password
            </button>

            <button
              onClick={() => {
                dispatch(logout())
                localStorage.removeItem("token")
                navigate("/login")
              }}
              className="border px-5 py-2 rounded-lg 
  text-red-500 border-red-300
  hover:bg-red-500 hover:text-white
  active:bg-red-600 transition"
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard