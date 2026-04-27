import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import AdminLayout from "../components/layout/AdminLayout"

function AdminRoute() {

  const { user } = useSelector(state => state.auth)

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />
  }

  return <AdminLayout />
}

export default AdminRoute