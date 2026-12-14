import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isAuthenticated: false,
  isLoading: true,
  user: null,
};

export const registerUser = createAsyncThunk(
  "/auth/register",

  async (formData) => {
    const response = await axios.post(
      "http://localhost:3000/api/auth/register",
      formData,
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);
export const loginUser = createAsyncThunk(
  "auth/login",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData,
        {
          withCredentials: true,
        }
      );
      localStorage.setItem("todoapp", JSON.stringify(response.data));

      return response.data;
    } catch (error) {
      console.log("AXIOS ERROR:", error.response?.data);

      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: error.message || "Server connection failed",
        }
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "/auth/logout",

  async () => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);
export const editProfile = createAsyncThunk(
  "auth/editProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        "http://localhost:3000/api/auth/edit-profile",
        formData,
        {
          withCredentials: true,
        }
      );

      localStorage.setItem("todoapp", JSON.stringify({
        ...JSON.parse(localStorage.getItem("todoapp") || "{}"),
        user: response.data.user,
      }));

      return response.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: error.message || "Profile update failed",
        }
      );
    }
  }
);



const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(registerUser.rejected, (state) => {
        state.isLoading = false;
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.success
          ? action.payload.user
          : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(loginUser.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })

      //profile
      .addCase(editProfile.pending, (state) => {
  state.isLoading = true;
  state.error = null;
})

.addCase(editProfile.fulfilled, (state, action) => {
  state.isLoading = false;
  state.user = action.payload.user;
  state.error = null;
})

.addCase(editProfile.rejected, (state, action) => {
  state.isLoading = false;
  state.error = action.payload || action.error.message;
})

      // LOGOUT
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;