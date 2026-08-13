import { createSelector } from "@reduxjs/toolkit"; // RTK re-exports reselect's createSelector
import { selectAllPosts } from "./postsSlice";

// Derived state: short posts (content < 100 chars) — recomputes ONLY when
// the `posts` array reference actually changes, not on every render.
export const selectShortPosts = createSelector([selectAllPosts], (posts) =>
  posts.filter((post) => post.content.length < 100)
);

// Analytics view: count of posts per platform.
export const selectPostCountByPlatform = createSelector(
  [selectAllPosts],
  (posts) => {
    return posts.reduce((counts, post) => {
      counts[post.platform] = (counts[post.platform] || 0) + 1;
      return counts;
    }, {});
  }
);

// Calendar view: posts grouped by the date (YYYY-MM-DD) they were created.
export const selectPostsByDate = createSelector([selectAllPosts], (posts) => {
  return posts.reduce((groups, post) => {
    const date = post.createdAt.slice(0, 10);
    (groups[date] ||= []).push(post);
    return groups;
  }, {});
});

// Parameterized selector factory: posts for one specific platform.
export const makeSelectPostsByPlatform = (platform) =>
  createSelector([selectAllPosts], (posts) =>
    posts.filter((post) => post.platform === platform)
  );
