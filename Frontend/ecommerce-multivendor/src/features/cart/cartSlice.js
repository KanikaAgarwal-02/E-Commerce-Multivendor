import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/axiosInstance";
import toast from "react-hot-toast";

// ✅ GET CART
export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const res = await axios.get("/cart");
  return res.data.items;
});

// ✅ ADD / INCREASE
// export const addToCart = createAsyncThunk("cart/add", async (data) => {
//   const res = await axios.post("/cart/add", data);
//   return res.data.cart.items;
// });

export const addToCart = createAsyncThunk(
  "cart/add",
  async (data, { dispatch }) => {
    await axios.post("/cart/add", data);
    dispatch(fetchCart()); // 🔥 auto refresh
  },
);

// ✅ UPDATE QUANTITY
export const updateCartItem = createAsyncThunk(
  "cart/update",
  async ({ productId, quantity }, { dispatch }) => {
    await axios.put(`/cart/update/${productId}`, { quantity });
    dispatch(fetchCart()); // 🔥 auto refresh
  },
);

// ✅ REMOVE
export const removeFromCartThunk = createAsyncThunk(
  "cart/remove",
  async (productId, { dispatch }) => {
    await axios.delete(`/cart/remove/${productId}`);
    dispatch(fetchCart()); // 🔥 auto refresh
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
  },

  reducers: {
    clearCart: (state) => {
      state.items = [];
    },
    setCart: (state, action) => {
      state.items = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      // ADD
      .addCase(addToCart.fulfilled, (state) => {
        toast.success("Added to cart");
      })

      // UPDATE
      .addCase(updateCartItem.fulfilled, (state) => {
        toast.success("Quantity updated");
      })

      // REMOVE
      .addCase(removeFromCartThunk.fulfilled, (state) => {
        toast.success("Item removed");
      });
  },
});

export const { clearCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;
