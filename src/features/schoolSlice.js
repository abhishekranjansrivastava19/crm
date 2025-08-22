import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  schoolCreate,
  schoolList,
  schoolDelete,
  schoolUpdate,
} from "../services/schoolService";

export const createSchool = createAsyncThunk(
  "school/createSchool",
  async (schoolData, { rejectWithValue }) => {
    try {
      const response = await schoolCreate(schoolData); // JSON object
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


// 🔁 Get School List
export const getSchool = createAsyncThunk(
  "school/getSchool",
  async (_, { rejectWithValue }) => {
    try {
      const result = await schoolList();
      return result;
    } catch (err) {
      return rejectWithValue(err.message || "school not found");
    }
  }
);

// ✏️ Update School
export const updateSchool = createAsyncThunk(
  "school/updateSchool",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const result = await schoolUpdate(id, updatedData);
      return { id, updatedData: result };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
// 🔁 Delete School
export const deleteSchool = createAsyncThunk(
  "school/deleteSchool",
  async (id, { rejectWithValue }) => {
    try {
      const response = await schoolDelete(id);
      return id; // return deleted id so we can remove it from state
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const schoolSlice = createSlice({
  name: "school",
  initialState: {
    loading: false,
    success: false,
    error: null,
    data: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createSchool.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createSchool.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data.push(action.payload);
      })
      .addCase(createSchool.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload || "Something went wrong";
      })
      // ▶️ Get
      .addCase(getSchool.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSchool.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✏️ UPDATE
      .addCase(updateSchool.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSchool.fulfilled, (state, action) => {
        state.loading = false;
        const { id, updatedData } = action.payload;
        state.data = state.data.map((school) =>
           school.id === id ? updatedData : school
        );
      })
      .addCase(updateSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ▶️ Delete
      .addCase(deleteSchool.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSchool.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter(
          (school) => school.id !== action.payload
        );
      })
      .addCase(deleteSchool.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default schoolSlice.reducer;
