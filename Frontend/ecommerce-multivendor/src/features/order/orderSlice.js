import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { createOrder, verifyPayment } from "./orderAPI"

export const createOrderThunk = createAsyncThunk(
  "order/create",
  async (amount) => {
    return await createOrder(amount)
  }
)

export const verifyPaymentThunk = createAsyncThunk(
  "order/verify",
  async (data) => {
    return await verifyPayment(data)
  }
)

const orderSlice = createSlice({
  name: "order",
  initialState: {
    order: null,
    loading: false,
    success: false
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(createOrderThunk.pending, (state) => {
        state.loading = true
      })

      .addCase(createOrderThunk.fulfilled, (state, action) => {
        state.loading = false
        state.order = action.payload
      })

      .addCase(verifyPaymentThunk.fulfilled, (state) => {
        state.success = true
      })
  }
})

export default orderSlice.reducer