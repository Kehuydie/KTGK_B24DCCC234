import React from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types";

function genId() {
  return "p" + Math.random().toString(36).slice(2, 9);
}

export default function CreatePage({ onCreate }: { onCreate: (p: Post) => void }) {
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<Post, "id" | "createdAt"> & { id?: string }) => {
    const id = genId();
    const createdAt = new Date().toISOString();
    const post: Post = { ...data, id, createdAt } as Post;
    onCreate(post);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return (
    <section className="page container">
      <h2>Tạo bài viết mới</h2>
      <PostForm onCancel={() => navigate("/")} onSubmit={handleSubmit} />
    </section>
  );
}
