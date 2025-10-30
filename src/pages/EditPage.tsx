import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types";

export default function EditPage({ posts, onUpdate }: { posts: Post[]; onUpdate: (p: Post) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === id);

  if (!post) {
    return <div className="container"><h3>Bài viết không tồn tại.</h3></div>;
  }

  const handleSubmit = (data: Omit<Post, "id" | "createdAt"> & { id?: string }) => {
    const updated: Post = { ...post, ...data };
    onUpdate(updated);
    alert("Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return (
    <section className="page container">
      <h2>Chỉnh sửa bài viết</h2>
      <PostForm initial={post} onCancel={() => navigate(`/posts/${post.id}`)} onSubmit={handleSubmit} />
    </section>
  );
}
