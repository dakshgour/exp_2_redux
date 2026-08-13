import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, selectPostsError } from "./features/posts/postsSlice";
import { fetchPlatforms } from "./features/platforms/platformsSlice";
import AddPost from "./components/AddPost";
import PostList from "./components/PostList";
import Analytics from "./components/Analytics";

function App() {
  const dispatch = useDispatch();
  const error = useSelector(selectPostsError);

  useEffect(() => {
    dispatch(fetchPlatforms());
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Content State Manager</h1>
      {error && (
        <p style={{ color: "red" }}>
          Couldn't reach the API ({error}). Add posts locally below instead.
        </p>
      )}
      <AddPost />
      <PostList />
      <Analytics />
    </div>
  );
}

export default App;
