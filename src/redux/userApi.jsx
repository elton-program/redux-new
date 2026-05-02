import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { act } from "react";

export const User = createAsyncThunk("userApp", async () => {
  const responce = await axios("https://fakestoreapi.com/users");
  return responce.data;
});
const thing = createSlice({
  name: "thing",
  initialState: {
    isLoading: false,
    isError: null,
    data: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    (builder.addCase(User.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = null;
      state.data = action.payload;
    }),
      builder.addCase(User.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = "xato yuzaga keldi";
        state.data = [];
      }),
      builder.addCase(User.pending, (state, action) => {
        state.isLoading = true;
        state.isError = null;
        state.data = [];
      }));
  },
});
export default thing.reducer;