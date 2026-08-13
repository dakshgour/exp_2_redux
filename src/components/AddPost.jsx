import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPost, addPostLocal } from "../features/posts/postsSlice";
import { selectAllPlatforms } from "../features/platforms/platformsSlice";

function AddPost() {
  const dispatch = useDispatch();
  const platforms = useSelector(selectAllPlatforms);
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("");

  // useCallback: stable function identity so it doesn't cause child re-renders
  // if this ever gets passed down as a prop.
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!content.trim() || !platform) return;

      // Try to persist via the mock API; fall back to local-only add
      // if the backend isn't reachable (e.g. still setting up Render).
      dispatch(createPost({ content, platform })).unwrap().catch(() => {
        dispatch(addPostLocal({ content, platform }));
      });

      setContent("");
      setPlatform("");
    },
    [content, platform, dispatch]
  );

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1.5rem" }}>
      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Post content"
        style={{ marginRight: 8 }}
      />
      <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
        <option value="">Select platform</option>
        {platforms.map((p) => (
          <option key={p.id} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
      <button type="submit" style={{ marginLeft: 8 }}>
        Add Post
      </button>
    </form>
  );
}

export default AddPost;
