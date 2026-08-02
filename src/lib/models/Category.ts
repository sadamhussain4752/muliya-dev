import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: String,
  description: String,
  imageUrl: String,
  isActive: { type: Boolean, default: true },
  createdBy: String,
  createdAt: { type: Date, default: Date.now },
  lang: { type: String, default: "1" },
  category_img_desktop: String,
  category_img_mobile: String,
});

export const Category =
  mongoose.models.Category || mongoose.model("Category", categorySchema);
