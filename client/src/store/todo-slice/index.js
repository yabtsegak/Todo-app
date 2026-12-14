import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../lib/axios";

// Initial state
const initialState = {
  todos: [],
  currentTodo: null,
  isLoading: false,
  error: null,
};

// 1. CREATE TODO
export const createTodo = createAsyncThunk(
  "todo/createTodo",
  async (todoData, { rejectWithValue }) => {
    try {
      const response = await api.post("/todos", todoData);
      return response.data.todo;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create todo"
      );
    }
  }
);

// 2. GET ALL TODOS
export const fetchTodos = createAsyncThunk(
  "todo/fetchTodos",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await api.get("/todos", {
        params: filters,
      });

      console.log("Todos API response:", response.data);

      return response.data.todos || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch todos"
      );
    }
  }
);

// 3. GET SINGLE TODO
export const fetchTodoById = createAsyncThunk(
  "todo/fetchTodoById",
  async (id, { rejectWithValue }) => {
    try {
      console.log(id)
      const response = await api.get(`/todos/${id}`);
      console.log(response.data.todo)
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Todo not found"
      );
    }
  }
);

// 4. UPDATE TODO
export const updateTodo = createAsyncThunk(
  "todo/updateTodo",
  async ({ id, todoData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/todos/${id}`, todoData);
      return response.data.todo;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update todo"
      );
    }
  }
);

// 5. DELETE TODO
export const deleteTodo = createAsyncThunk(
  "todo/deleteTodo",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/todos/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete todo"
      );
    }
  }
);

// 6. TOGGLE TODO COMPLETION
export const toggleTodo = createAsyncThunk(
  "todo/toggleTodo",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/todos/${id}/toggle`);
      console.log("Toggle API response:", response.data);
      return response.data.todo;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update todo status"
      );
    }
  }
);

// Todo Slice
const todoSlice = createSlice({
  name: "todo",
  initialState,

  reducers: {
    clearCurrentTodo: (state) => {
      state.currentTodo = null;
    },

    clearTodoError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE
      .addCase(createTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
    state.todos.unshift(action.payload);
  }
      }).addCase(createTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // FETCH ALL
      .addCase(fetchTodos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
  state.isLoading = false;
  state.todos = Array.isArray(action.payload)
    ? action.payload
    : [];
})
      .addCase(fetchTodos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // FETCH SINGLE
      .addCase(fetchTodoById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTodoById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentTodo = action.payload;
      })
      .addCase(fetchTodoById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.isLoading = false;

        const index = state.todos.findIndex(
          (todo) => todo._id === action.payload._id
        );

        if (index !== -1) {
          state.todos[index] = action.payload;
        }

        state.currentTodo = action.payload;
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // DELETE
      .addCase(deleteTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.isLoading = false;

        state.todos = state.todos.filter(
          (todo) => todo._id !== action.payload
        );

        if (state.currentTodo?._id === action.payload) {
          state.currentTodo = null;
        }
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      }).addCase(toggleTodo.pending, (state) => {
  state.isLoading = true;
  state.error = null;
})

.addCase(toggleTodo.fulfilled, (state, action) => {
  state.isLoading = false;

  if (!action.payload) return;

  const updatedTodo = action.payload;

  // Update todos list
  const index = state.todos.findIndex(
    (todo) => todo._id === updatedTodo._id
  );

  if (index !== -1) {
    state.todos[index] = updatedTodo;
  }

  // Update single todo
  if (state.currentTodo?._id === updatedTodo._id) {
    state.currentTodo = updatedTodo;
  }
})

.addCase(toggleTodo.rejected, (state, action) => {
  state.isLoading = false;
  state.error = action.payload || action.error.message;
});
  },
});

export const { clearCurrentTodo, clearTodoError } = todoSlice.actions;

export default todoSlice.reducer;