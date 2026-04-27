import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dialog, setDialog] = useState(null)

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await dispatch(loginUser(form)).unwrap();

      await new Promise((resolve) => setTimeout(resolve, 800));
      setLoading(false);

      setDialog({
        type: "success",
        message: "Login Successful!",
        role: res.user.role
      });

    } catch (error) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setLoading(false);

      setDialog({
        type: "error",
        message: "Invalid email or password"
      });
    }
  };


  return (
    // <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-600 via-purple-600 to-pink-500">
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#141E30] via-[#243B55] to-[#0f2027]">
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <motion.div
        initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        whileHover={{ y: -20 }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="relative backdrop-blur-2xl bg-white/10 border border-white/20 
  shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-3xl p-10 
  w-full max-w-md text-white"
      >

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl font-bold mb-8 text-center"
        >
          Welcome Back
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-200"
            // className="w-full px-4 py-3 rounded-xl bg-white/20 focus:outline-none focus:ring-2 focus:ring-white placeholder-white"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-200"
            // className="w-full px-4 py-3 rounded-xl bg-white/20 focus:outline-none focus:ring-2 focus:ring-white placeholder-white"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ y: -6 }}
            disabled={loading}
            className="w-full bg-linear-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </motion.button>

          {/* Toggle to Register */}
          <p className="text-center text-sm mt-4">
            New user?{" "}
            <Link
              to="/register"
              className="underline font-medium hover:text-gray-200 transition"
            >
              Create Account
            </Link>
          </p>

        </form>
      </motion.div>

      <AnimatePresence>
        {dialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* Blur Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Dialog */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-2xl z-50 w-[90%] max-w-sm text-center"
            >

              <h2
                className={`text-xl font-bold mb-3 ${dialog.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
                  }`}
              >
                {dialog.type === "success" ? "Success" : "Error"}
              </h2>

              <p className="text-gray-600 mb-6">
                {dialog.message}
              </p>

              <button
                onClick={() => {
                  if (dialog.type === "success") {
                    if (dialog.role === "admin") {
                      navigate("/admin/dashboard");
                    } else {
                      navigate("/", { replace: true }); // 🔥 important
                    }
                  }
                  setDialog(null);
                }}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                OK
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Login;