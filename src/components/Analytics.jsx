import { useSelector } from "react-redux";
import {
  selectShortPosts,
  selectPostCountByPlatform,
} from "../features/posts/postsSelectors";

function Analytics() {
  // Both of these are memoized (createSelector) — they only recompute
  // when state.posts.entities actually changes, not on unrelated re-renders.
  const shortPosts = useSelector(selectShortPosts);
  const countByPlatform = useSelector(selectPostCountByPlatform);

  return (
    <div style={{ marginTop: "1.5rem", padding: "1rem", border: "1px solid #ccc" }}>
      <h3>Analytics</h3>
      <p>Short posts ({"<"}100 chars): {shortPosts.length}</p>
      <ul>
        {Object.entries(countByPlatform).map(([platform, count]) => (
          <li key={platform}>
            {platform}: {count} post{count !== 1 ? "s" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Analytics;
