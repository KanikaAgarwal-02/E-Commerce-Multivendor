import { useState } from "react"
import axiosInstance from "../services/axiosInstance"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

function ChangePassword() {

  const navigate = useNavigate()

  const [oldPassword, setOld] = useState("")
  const [newPassword, setNew] = useState("")
  const [confirmPassword, setConfirm] = useState("")
  const [error, setError] = useState("")

  const changePassword = async () => {

    // ✅ Confirm password validation
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    try {

      await axiosInstance.put("/users/change-password", {
        oldPassword,
        newPassword
      })

      navigate("/dashboard")

    } catch (error) {
      console.log(error)
    }

  }

  return (

    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 py-12 px-4">

      <div className="max-w-xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-sm border mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            Change Password
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Update your account password securely
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-md border border-gray-100"
        >

          {/* Old Password */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              Old Password
            </label>

            <input
              type="password"
              placeholder="Enter old password"
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              onChange={(e) => setOld(e.target.value)}
            />
          </div>

          {/* New Password */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              New Password
            </label>

            <input
              type="password"
              placeholder="Enter new password"
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              onChange={(e) => {
                setNew(e.target.value)
                setError("")
              }}
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">
              Confirm New Password
            </label>

            <input
              type="password"
              placeholder="Re-enter new password"
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              onChange={(e) => {
                setConfirm(e.target.value)
                setError("")
              }}
            />

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm mt-2">
                {error}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">

            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              onClick={changePassword}
              className="flex-1 bg-linear-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl shadow-md"
            >
              Update Password
            </motion.button>

            <button
              onClick={() => navigate("/dashboard")}
              className="flex-1 border border-gray-300 hover:border-indigo-400 px-6 py-3 rounded-xl transition"
            >
              Cancel
            </button>

          </div>

        </motion.div>

      </div>

    </div>

  )
}

export default ChangePassword