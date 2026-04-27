import { motion } from "framer-motion";

const About = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-20 px-6">

            <div className="max-w-6xl mx-auto">

                {/* 🔥 HERO SECTION */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-extrabold tracking-tight mb-6 
bg-[linear-gradient(90deg,#4f46e5,#7c3aed,#ec4899,#06b6d4)] 
bg-clip-text text-transparent animate-gradient">
                        About NexaMart
                    </h1>

                    <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
                        NexaMart is a modern multi-vendor eCommerce platform designed to deliver
                        a seamless, scalable, and premium shopping experience using cutting-edge
                        full-stack technologies.
                    </p>
                </motion.div>

                {/* 🔥 GLASS CARDS GRID */}
                <div className="grid md:grid-cols-2 gap-10">

                    {/* 🚀 Vision */}
                    <motion.div
                        whileHover={{ y: -6 }}
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative group p`-[1px] rounded-3xl 
            bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500"
                    >
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-7 h-full shadow-xl border border-white/40">
                            <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                                🚀 Project Vision
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                The goal of NexaMart is to build a scalable multi-vendor ecosystem
                                where sellers can manage products efficiently while users enjoy
                                a smooth, interactive and premium shopping journey.
                            </p>
                        </div>
                    </motion.div>

                    {/* 🛠 Tech */}
                    <motion.div
                        whileHover={{ y: -6 }}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative group p`-[1px] rounded-3xl 
            bg-linear-to-br from-purple-500 via-indigo-500 to-blue-500"
                    >
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-7 h-full shadow-xl border border-white/40">
                            <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                                🛠 Tech Stack
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Built using MongoDB, Express.js, React.js, and Node.js (MERN stack),
                                enhanced with Redux Toolkit for state management and TailwindCSS
                                for modern UI/UX design.
                            </p>
                        </div>
                    </motion.div>

                    {/* 💡 Features */}
                    <motion.div
                        whileHover={{ y: -6 }}
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative group p`-[1px] rounded-3xl 
            bg-linear-to-br from-pink-500 via-purple-500 to-indigo-500"
                    >
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-7 h-full shadow-xl border border-white/40">
                            <h3 className="text-xl font-semibold mb-4 text-indigo-600">
                                💡 Features
                            </h3>

                            <ul className="text-gray-600 text-sm space-y-2">
                                <li className="flex items-center gap-2">✨ Multi-vendor system</li>
                                <li className="flex items-center gap-2">🛒 Smart cart & checkout</li>
                                <li className="flex items-center gap-2">🔐 Authentication & security</li>
                                <li className="flex items-center gap-2">📊 Admin dashboard</li>
                                <li className="flex items-center gap-2">🔔 Notifications & wishlist</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* 🎯 Goal */}
                    <motion.div
                        whileHover={{ y: -6 }}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative group p`-[1px] rounded-3xl 
            bg-linear-to-br from-indigo-500 via-blue-500 to-cyan-500"
                    >
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-7 h-full shadow-xl border border-white/40">
                            <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                                🎯 Goal
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                This project showcases real-world full-stack expertise including
                                scalable architecture, API integration, state synchronization,
                                and premium UI/UX design practices.
                            </p>
                        </div>
                    </motion.div>

                </div>

                {/* 🔥 BOTTOM CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-20 text-center"
                >
                    <div className="inline-block px-8 py-4 rounded-2xl 
          bg-linear-to-r from-indigo-500 to-purple-500 text-white shadow-lg">
                        <p className="font-medium">
                            Built with ❤️ using MERN Stack
                        </p>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default About;