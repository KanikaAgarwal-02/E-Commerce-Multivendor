import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const UserDropdown = () => {
  return (
    <Menu as="div" className="relative inline-block text-left">
      
      <Menu.Button className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
        My Activity
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Menu.Items className="absolute right-0 mt-2 w-52 bg-white shadow-lg rounded-xl p-2 z-50">
          <motion.div initial={{ y: -10 }} animate={{ y: 0 }}>

            <Menu.Item>
              {({ active }) => (
                <Link
                  to="/my-orders"
                  className={`block px-4 py-2 rounded ${active ? "bg-gray-100" : ""}`}
                >
                  Track Orders
                </Link>
              )}
            </Menu.Item>

            <Menu.Item>
              {({ active }) => (
                <Link
                  to="/addresses"
                  className={`block px-4 py-2 rounded ${active ? "bg-gray-100" : ""}`}
                >
                  Addresses
                </Link>
              )}
            </Menu.Item>

            <Menu.Item>
              {({ active }) => (
                <Link
                  to="/notifications"
                  className={`block px-4 py-2 rounded ${active ? "bg-gray-100" : ""}`}
                >
                  Notifications
                </Link>
              )}
            </Menu.Item>

          </motion.div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
};

export default UserDropdown;