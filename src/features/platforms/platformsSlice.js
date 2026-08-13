import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export const fetchPlatforms = createAsyncThunk(
  "platforms/fetchPlatforms",
  async () => {
    const res = await fetch(`${API_URL}/platforms`);
    return await res.json();
  }
);

const platformsSlice = createSlice({
  name: "platforms",
  initialState: { list: [], loading: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatforms.pending, (state) => {
        state.loading = "pending";
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.list = action.payload;
      });
  },
});

export default platformsSlice.reducer;
export const selectAllPlatforms = (state) => state.platforms.list;
