import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { registerUser } from "../features/auth/authSlice";
import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {

    const dispatch = useDispatch();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await dispatch(registerUser(form)).unwrap();
            setSuccess(true);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        // <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-600 via-blue-600 to-pink-500">
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#141E30] via-[#243B55] to-[#0f2027]">
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            <motion.div
                initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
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

                <h2 className="text-3xl font-bold mb-8 text-center">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <motion.input
                        whileFocus={{ scale: 1.02 }}
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-200"
                        // className="w-full px-4 py-3 rounded-xl bg-white/20 focus:outline-none focus:ring-2 focus:ring-white placeholder-white"
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                    />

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
                        // whileHover={{ scale: 1.03 }}
                        whileHover={{
                            y: -6,
                            transition: { duration: 0.3 }
                        }}
                        className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold shadow-lg"
                    // className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold shadow-lg"
                    >
                        Register
                    </motion.button>

                    {success && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center mt-4"
                        >
                            <p className="text-green-300 font-semibold">
                                Registration Successful!
                            </p>

                            <Link
                                to="/login"
                                className="underline text-white font-medium"
                            >
                                Now Login
                            </Link>
                        </motion.div>
                    )}

                    {!success && (
                        <p className="text-center text-sm mt-4">
                            Already have an account?{" "}
                            <Link to="/login" className="underline font-medium">
                                Login
                            </Link>
                        </p>
                    )}

                </form>
            </motion.div>
        </div>
    );
};

export default Register;