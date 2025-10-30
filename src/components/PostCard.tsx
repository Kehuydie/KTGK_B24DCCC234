import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Post } from "../types";

function shortDesc(text: string, n = 100) {
  if (!text) return "";
  return text.length > n ? text.slice(0, n) + "..." : text;
}

export default function PostCard({ post, onDelete }: { post: Post; onDelete: (id: string) => void }) {
  const navigate = useNavigate();

  return (
    <article className="card">
      <div className="card-thumb">
        <img src={post.thumbnail} alt={post.title} className="thumb-img" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-meta">{post.author} • {new Date(post.createdAt).toLocaleDateString()}</p>
        <p className="card-desc">{shortDesc(post.content, 100)}</p>

        <div className="card-actions">
          <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
          <Link to={`/posts/edit/${post.id}`} className="link-btn">Sửa</Link>
          <button className="delete-btn" onClick={() => {
            if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
              onDelete(post.id);
            }
          }}>Xóa</button>
        </div>
      </div>
    </article>
  );
}
