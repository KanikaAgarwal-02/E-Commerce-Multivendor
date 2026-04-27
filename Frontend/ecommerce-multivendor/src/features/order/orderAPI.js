import axios from "../../services/axiosInstance"

export const createOrder = async (amount) => {
  const res = await axios.post("/orders", { amount })
  return res.data
}

export const verifyPayment = async (paymentData) => {
  const res = await axios.post("/orders/verify", paymentData)
  return res.data
}