import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Comments() {
  const { id } = useParams();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, [id]);

  return (
    <div className="container">
      <h2 className="title">Comments for Post {id}</h2>

      <div className="commentList">
        {comments.map((c) => (
          <div key={c.id} className="commentCard">
            <h3>{c.name}</h3>
            <p>{c.body}</p>
            <small>{c.email}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
