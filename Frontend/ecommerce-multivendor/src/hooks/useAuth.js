import { useSelector } from "react-redux"

function useAuth() {

  const { user, token } = useSelector(state => state.auth)

  return {
    isAuthenticated: !!token,
    user
  }
}

export default useAuth