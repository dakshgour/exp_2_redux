import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  nanoid,
} from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

// --- Normalization (Assignment 3) -----------------------------------------
// Instead of items: [], we store { ids: [], entities: { id: post } }.
// This is the "flat lookup table" pattern - O(1) access/update by id,
// no scanning arrays to find/update/delete a single post.
const postsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});

const initialState = postsAdapter.getInitialState({
  loading: "idle", // 'idle' | 'pending' | 'succeeded' | 'failed'
  error: null,
});

// --- Async data fetching (Assignment 2) ------------------------------------
// createAsyncThunk auto-generates pending/fulfilled/rejected action types.
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/posts`);
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Optional: persist a new post to the mock API too, so it survives a refresh.
export const createPost = createAsyncThunk(
  "posts/createPost",
  async (post, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(post),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    // --- Assignment 1: manual CRUD via reducers (kept for local-only edits) ---
    addPostLocal: {
      reducer: postsAdapter.addOne,
      prepare: ({ content, platform }) => ({
        payload: {
          id: nanoid(),
          content,
          platform,
          createdAt: new Date().toISOString(),
        },
      }),
    },
    updatePost: postsAdapter.updateOne, // payload: { id, changes: {...} }
    deletePost: postsAdapter.removeOne, // payload: id
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = "pending";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = "succeeded";
        postsAdapter.setAll(state, action.payload); // replace normalized state
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.payload ?? action.error.message;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        postsAdapter.addOne(state, action.payload);
      });
  },
});

export const { addPostLocal, updatePost, deletePost } = postsSlice.actions;
export default postsSlice.reducer;

// --- Selectors (Assignment 4 groundwork) -----------------------------------
// getSelectors() gives you selectAll, selectById, selectIds "for free",
// already scoped to state.posts.
export const {
  selectAll: selectAllPosts,
  selectById: selectPostById,
  selectIds: selectPostIds,
} = postsAdapter.getSelectors((state) => state.posts);

export const selectPostsLoading = (state) => state.posts.loading;
export const selectPostsError = (state) => state.posts.error;
