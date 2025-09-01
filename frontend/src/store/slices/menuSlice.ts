import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { FoodItem, MenuState, ApiResponse } from "../../types";

const API_BASE_URL = "http://192.168.0.164:3000/api";

// Async thunk for fetching menu items
export const fetchMenuItems = createAsyncThunk(
  "menu/fetchMenuItems",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/menu`);
      const data: ApiResponse<FoodItem[]> = await response.json();

      if (!data.success || !data.data) {
        throw new Error(data.error || "Failed to fetch menu items");
      }

      return data.data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to fetch menu items"
      );
    }
  }
);

const initialState: MenuState = {
  items: [],
  loading: false,
  error: null,
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchMenuItems.fulfilled,
        (state, action: PayloadAction<FoodItem[]>) => {
          state.loading = false;
          state.items = action.payload;
        }
      )
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = menuSlice.actions;
export default menuSlice.reducer;
