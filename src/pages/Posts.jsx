import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const openComments = (id) => {
    navigate(`/comments/${id}`);
  };

  return (
    <div className="container">
      <h2 className="title">Posts</h2>

      <div className="cardContainer">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            body={post.body}
            onClick={() => openComments(post.id)}
          />
        ))}
      </div>
    </div>
  );
}
