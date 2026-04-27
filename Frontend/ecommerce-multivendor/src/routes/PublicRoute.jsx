import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

function PublicRoute({ children }) {
  const { user } = useSelector(state => state.auth)

  if (user) {
    if (user.role === "admin") {
      return <Navigate to="/admin/dashboard" />
    }
    return <Navigate to="/dashboard" />
  }

  return children
}

export default PublicRoute