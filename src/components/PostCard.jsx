export default function PostCard({ title, body, onClick }) {
  return (
    <div className="postCard" onClick={onClick}>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}
