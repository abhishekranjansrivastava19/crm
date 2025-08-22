import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginUserService, loginUserCreate } from "../services/loginService";

export const createUser = createAsyncThunk(
  "auth/createUser",
  async (userData, { rejectWithValue }) => {
    try {
      const result = await loginUserCreate(
        userData.username,
        userData.password
      );

      if (
        result &&
        result.username &&
        result.type === import.meta.env.VITE_TYPE
      ) {
        return result;
      } else {
        return rejectWithValue("Invalid credentials");
      }
    } catch (err) {
      return rejectWithValue(err.message || "Login failed");
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ userName, password }, { rejectWithValue }) => {
    try {
      const result = await loginUserService(userName, password);
      // console.log("Login API result", result);
      if (
        result &&
        result.username &&
        result.type === import.meta.env.VITE_TYPE
      ) {
        return result;
      } else {
        return rejectWithValue("Invalid credentials");
      }
    } catch (err) {
      return rejectWithValue(err.message || "Login failed");
    }
  }
);

const userFromStorage = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;

const initialState = {
  user: userFromStorage,
  isLoggedIn: !!userFromStorage,
  loading: false,
  error: null,
};

const loginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutUser: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      // 👇 Add createUser cases here
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isLoggedIn = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isLoggedIn = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logoutUser } = loginSlice.actions;
export default loginSlice.reducer;
