import { useParams, useNavigate } from "react-router";
import { posts } from "../data/posts";

export default function PostView() {
  const { postId } = useParams();
  const navigate = useNavigate();

  // Find the post that matches the ID from the URL parameter
  const post = posts.find((p) => p.id === parseInt(postId, 10));

  // Error boundary safety if a user types a non-existent ID in the URL
  if (!post) {
    return (
      <div>
        <h2>Post Not Found</h2>
        <button onClick={() => navigate("/")}>Return to Feed</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", lineHeight: "1.6" }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      
      <hr style={{ margin: "2rem 0", borderColor: "#eee" }} />
      
      {/* Bonus Challenge: Programmatic Navigation */}
      <button 
        onClick={() => navigate("/")} 
        style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
      >
        ← Return to Feed
      </button>
    </div>
  );
}