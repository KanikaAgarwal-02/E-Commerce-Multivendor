import { motion } from "framer-motion";

const Button = ({ children, onClick, className = "", variant = "primary" }) => {

  const base = "px-6 py-3 rounded-xl shadow-md text-white";

  const variants = {
    primary: "bg-primary",
    gradient: "bg-gradient-to-r from-indigo-500 to-purple-500",
    outline: "border border-gray-300 text-black bg-white"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;



// import { motion } from "framer-motion";

// const Button = ({ children, onClick, className = "" }) => {
//   return (
//     <motion.button
//       whileTap={{ scale: 0.95 }}
//       whileHover={{ scale: 1.05 }}
//       onClick={onClick}
//       className={`px-6 py-3 rounded-xl shadow-md text-white 
//       bg-primary ${className}`}
//     >
//       {children}
//     </motion.button>
//   );
// };

// export default Button;