import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../services/axiosInstance";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await axios.get("/products");
  return res.data;
});

export const fetchProductDetail = createAsyncThunk(
  "products/detail",
  async (id) => {
    const res = await axios.get(`/products/${id}`);
    return res.data;
  },
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, data }, { dispatch }) => {
    await axios.put(`/products/${id}`, data);
    dispatch(fetchProducts()); // 🔥 refresh
  },
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, { dispatch }) => {
    await axios.delete(`/products/${id}`);
    dispatch(fetchProducts());
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: { items: [], product: null, loading: false },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products; // ✅ FIX
      })

      .addCase(fetchProductDetail.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProductDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      });
  },
});

export default productSlice.reducer;
