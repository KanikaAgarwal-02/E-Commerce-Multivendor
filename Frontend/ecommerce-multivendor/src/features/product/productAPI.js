import axios from "../../services/axiosInstance"

export const fetchProducts = async (params) => {

  const res = await axios.get("/products", { params })

  return res.data
}