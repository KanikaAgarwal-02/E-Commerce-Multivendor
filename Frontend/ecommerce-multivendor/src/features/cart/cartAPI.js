import axios from "../../services/axiosInstance"

export const getCart = async () => {

  const res = await axios.get("/cart")

  return res.data
}

export const addToCartAPI = async (productId) => {

  const res = await axios.post("/cart/add", { productId })

  return res.data
}