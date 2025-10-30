import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Post } from "./types";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import CreatePage from "./pages/CreatePage";
import PostDetail from "./pages/PostDetail";
import EditPage from "./pages/EditPage";


const samplePosts: Post[] = [
  {
    id: "p1",
    title: "Những xu hướng công nghệ nổi bật 2025",
    author: "Nguyễn Văn A",
    thumbnail: "https://picsum.photos/seed/tech1/800/600",
    content: "Bài viết nói về AI, edge computing, và nhiều thứ khác. ".repeat(40),
    category: "Công nghệ",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  },
  {
    id: "p2",
    title: "Kinh nghiệm du lịch bụi Bắc Việt",
    author: "Trần Thị B",
    thumbnail: "https://picsum.photos/seed/travel1/800/600",
    content: "Hành trình, lưu ý, và mẹo vặt khi đi du lịch bụi. ".repeat(40),
    category: "Du lịch",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  },
  {
    id: "p3",
    title: "Món phở truyền thống Hà Nội",
    author: "Lê C",
    thumbnail: "https://picsum.photos/seed/food1/800/600",
    content: "Công thức nấu phở và lịch sử của nó. ".repeat(40),
    category: "Ẩm thực",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: "p4",
    title: "8 thói quen để sống khỏe mỗi ngày",
    author: "Đỗ D",
    thumbnail: "https://picsum.photos/seed/life1/800/600",
    content: "Lời khuyên về dinh dưỡng, giấc ngủ, tập luyện... ".repeat(40),
    category: "Đời sống",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 100).toISOString(),
  },
  {
    id: "p5",
    title: "Các startup Việt đáng chú ý",
    author: "Phạm E",
    thumbnail: "https://picsum.photos/seed/tech2/800/600",
    content: "Danh sách startup và phân tích ngắn. ".repeat(40),
    category: "Công nghệ",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
  },
  {
    id: "p6",
    title: "Ăn chay vẫn đủ dinh dưỡng",
    author: "Hoàng F",
    thumbnail: "https://picsum.photos/seed/food2/800/600",
    content: "Gợi ý thực đơn ăn chay cân bằng. ".repeat(40),
    category: "Ẩm thực",
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const raw = localStorage.getItem("blog_posts_v1");
      if (raw) return JSON.parse(raw) as Post[];
    } catch (e) {

    }
    return samplePosts;
  });

  useEffect(() => {
    localStorage.setItem("blog_posts_v1", JSON.stringify(posts));
  }, [posts]);

  const addPost = (p: Post) => setPosts(prev => [p, ...prev]);
  const updatePost = (p: Post) => setPosts(prev => prev.map(x => (x.id === p.id ? p : x)));
  const deletePost = (id: string) => setPosts(prev => prev.filter(x => x.id !== id));

  return (
    <BrowserRouter>
      <div className="app-root">
        <Navbar />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
            <Route path="/posts" element={<PostList posts={posts} onDelete={deletePost} />} />
            <Route path="/posts/create" element={<CreatePage onCreate={addPost} />} />
            <Route path="/create" element={<Navigate to="/posts/create" replace />} />
            <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={(id) => { deletePost(id); }} />} />
            <Route path="/posts/edit/:id" element={<EditPage posts={posts} onUpdate={updatePost} />} />
            <Route path="*" element={<div style={{ padding: 20 }}>Trang không tìm thấy</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
