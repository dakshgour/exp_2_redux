import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/postsSlice";
import platformsReducer from "../features/platforms/platformsSlice";

// Single source of truth: every domain gets its own slice (reducer key).
// This matches the "flat state structure" pattern from the experiment doc:
// { posts: {...}, platforms: {...} }
export const store = configureStore({
  reducer: {
    posts: postsReducer,
    platforms: platformsReducer,
  },
});
