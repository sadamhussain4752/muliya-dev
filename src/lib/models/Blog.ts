import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  body: String,
  imageUrl: String,
  blog_type: String,
  isActive: { type: Boolean, default: true },
  createdBy: String,
  createdAt: { type: Date, default: Date.now },
  lang: String,
  meta_title: String,
  meta_description: String,
  meta_keywords: String,
  canonical_url: String,
});

export const Blog =
  mongoose.models.Blogs || mongoose.model("Blogs", BlogSchema);
