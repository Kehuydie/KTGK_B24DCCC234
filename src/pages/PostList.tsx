import React, { useMemo, useState } from "react";
import { Post } from "../types";
import PostCard from "../components/PostCard";
import { Link } from "react-router-dom";


export default function PostList({ posts, onDelete }: { posts: Post[]; onDelete: (id: string) => void }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const key = q.trim().toLowerCase();
    if (!key) return posts;
    return posts.filter(p => p.title.toLowerCase().includes(key));
  }, [posts, q]);

  return (
    <section className="page container">
      <div className="page-header">
        <div>
          <h1>Danh sách bài viết</h1>
          <p className="muted">Tổng: {posts.length} bài</p>
        </div>

        <div className="header-actions">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tiêu đề..." />
          <Link to="/posts/create" className="btn">Viết bài mới</Link>
        </div>
      </div>

      <div className="grid">
        {filtered.map(p => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-result">Không tìm thấy bài viết phù hợp.</p>
      )}
    </section>
  );
}
