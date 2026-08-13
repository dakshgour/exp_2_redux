import { memo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletePost } from "../features/posts/postsSlice";
import { selectAllPosts, selectPostsLoading } from "../features/posts/postsSlice";

// React.memo: this only re-renders if ITS OWN props change, not whenever
// the parent (or unrelated slice state) re-renders.
const PostItem = memo(function PostItem({ post, onDelete }) {
  console.log("rendering post:", post.id); // watch this in devtools console
  return (
    <li>
      <strong>[{post.platform}]</strong> {post.content}
      <button onClick={() => onDelete(post.id)} style={{ marginLeft: 8 }}>
        Delete
      </button>
    </li>
  );
});

function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const loading = useSelector(selectPostsLoading);

  // useCallback: same delete handler reference across renders so PostItem's
  // memo comparison doesn't break every time PostList re-renders.
  const handleDelete = useCallback((id) => dispatch(deletePost(id)), [dispatch]);

  if (loading === "pending") return <p>Loading posts...</p>;
  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <ul>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onDelete={handleDelete} />
      ))}
    </ul>
  );
}

export default PostList;
