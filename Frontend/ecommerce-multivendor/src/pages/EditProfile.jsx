import { useSelector } from "react-redux"
import { useState } from "react"
import axiosInstance from "../services/axiosInstance"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

function EditProfile() {

  const { user } = useSelector(state => state.auth)
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name || "")
  const [contact, setContact] = useState(user?.contact || "")
  const [gender, setGender] = useState(user?.gender || "")
  const [address, setAddress] = useState(user?.address || "")

  const updateProfile = async () => {
    try {

      await axiosInstance.put("/users/profile", {
        name,
        contact,
        gender,
        address,

        // 🔥 backend break na ho isliye email hidden bhej rahe
        email: user?.email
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
            Edit Profile
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage your personal details
          </p>
        </motion.div>


        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-md border border-gray-100"
        >

          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              Full Name
            </label>

            <input
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Contact */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              Contact Number
            </label>

            <input
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="+91 XXXXX XXXXX"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          {/* Gender */}
          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-2">
              Gender
            </label>

            <select
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Address */}
          <div className="mb-6">
            <label className="block text-sm text-gray-600 mb-2">
              Address
            </label>

            <textarea
              rows="3"
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">

            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              onClick={updateProfile}
              className="flex-1 bg-linear-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl shadow-md"
            >
              Save Changes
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

export default EditProfile