import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState: {
    items: [],
  },

  reducers: {
    setWishlist: (state, action) => {
      state.items = action.payload;
    },

    toggleWishlist: (state, action) => {
      const product = action.payload;

      const exist = state.items.find((p) => p._id === product._id);

      if (exist) {
        state.items = state.items.filter((p) => p._id !== product._id);
        toast("Removed from wishlist");
      } else {
        state.items.push(product);
        toast.success("Added to wishlist");
      }
    },
  },
});

export const { toggleWishlist, setWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer;
