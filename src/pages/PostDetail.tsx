import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Post } from "../types";

export default function PostDetail({ posts, onDelete }: { posts: Post[]; onDelete: (id: string) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);

  if (!post) {
    return <div className="container"><h3>Bài viết không tồn tại.</h3></div>;
  }

  return (
    <section className="page container">
      <div className="detail-top">
        <img src={post.thumbnail} alt={post.title} className="detail-thumb" />
        <div>
          <h1>{post.title}</h1>
          <p className="muted">{post.author} • {new Date(post.createdAt).toLocaleDateString()} • {post.category}</p>
        </div>
      </div>

      <div className="detail-content">
        {}
        <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{post.content}</div>
      </div>

      <div className="detail-actions">
        <button onClick={() => navigate(-1)} className="btn-secondary">Quay lại</button>
        <Link to={`/posts/edit/${post.id}`} className="btn">Chỉnh sửa</Link>
        <button className="btn-danger" onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
            onDelete(post.id);
            navigate("/");
          }
        }}>Xóa bài viết</button>
      </div>
    </section>
  );
}
