import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div>
      <h1>AD 312 in Seattle Blog Feed</h1>
      <p>Check out our latest insights:</p>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ margin: "10px 0" }}>
            <Link 
              to={`/post/${post.id}`} 
              style={{ fontSize: "1.2rem", fontWeight: "bold", textDecoration: "none", color: "#0070f3" }}
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}