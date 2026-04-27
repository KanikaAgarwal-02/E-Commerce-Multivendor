import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"

const AdminLayout = () => {
  return (

    <div className="flex min-h-screen bg-gray-50">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        {/* Top Header */}
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center">

          <div>
            <h1 className="font-semibold text-gray-800">
              Dashboard
            </h1>
            <p className="text-xs text-gray-500">
              Manage your store
            </p>
          </div>

          <div className="flex items-center gap-4">

            <div className="text-sm text-gray-600">
              Welcome back 👋
            </div>

            <div className="w-9 h-9 bg-indigo-600 text-white flex items-center justify-center rounded-full">
              A
            </div>

          </div>

        </div>

        <div className="p-6">
          <Outlet />
        </div>

      </div>

    </div>

  )
}

export default AdminLayout