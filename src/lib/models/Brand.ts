import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  imageUrl: String,
  isActive: { type: Boolean, default: true },
  createdBy: { type: String, required: true },
  category_id: String,
  createdAt: { type: Date, default: Date.now },
  lang: { type: String, required: true },
  banner_img: [String],
  banner_mob_img: [String],
});

export const Brand =
  mongoose.models.Brand || mongoose.model("Brand", BrandSchema);
