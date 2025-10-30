import React, { useState } from "react";
import { Post, Category } from "../types";


export default function PostForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Partial<Post>;
  onSubmit: (data: Omit<Post, "id" | "createdAt"> & { id?: string }) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState<Category>((initial?.category as Category) ?? "Khác");

  const [errors, setErrors] = useState<{ title?: string; author?: string; content?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!title || title.trim().length < 10) e.title = "Tiêu đề bắt buộc (ít nhất 10 ký tự)";
    if (!author || author.trim().length < 3) e.author = "Tác giả bắt buộc (ít nhất 3 ký tự)";
    if (!content || content.trim().length < 50) e.content = "Nội dung bắt buộc (ít nhất 50 ký tự)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      id: initial?.id,
      title: title.trim(),
      author: author.trim(),
      thumbnail: thumbnail.trim() || "https://picsum.photos/800/600",
      content: content.trim(),
      category,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-row">
        <label>Tiêu đề</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nhập tiêu đề..." />
        {errors.title && <small className="error">{errors.title}</small>}
      </div>

      <div className="form-row two-col">
        <div>
          <label>Tác giả</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Tên tác giả..." />
          {errors.author && <small className="error">{errors.author}</small>}
        </div>
        <div>
          <label>URL ảnh thumbnail</label>
          <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} placeholder="https://..." />
        </div>
      </div>

      <div className="form-row">
        <label>Nội dung</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={12} placeholder="Nhập nội dung (ít nhất 50 ký tự)..." />
        {errors.content && <small className="error">{errors.content}</small>}
      </div>

      <div className="form-row two-col align-end">
        <div>
          <label>Thể loại</label>
          <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            <option>Công nghệ</option>
            <option>Du lịch</option>
            <option>Ẩm thực</option>
            <option>Đời sống</option>
            <option>Khác</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onCancel}>Hủy</button>
          <button type="submit" className="btn-primary">Đăng bài</button>
        </div>
      </div>
    </form>
  );
}
