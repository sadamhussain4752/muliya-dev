import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  amount: Number,
  offeramount: Number,
  images: [String],
  color: String,
  weight: String,
  dimensions: String,
  sku: String,
  availability: String,
  qty: Number,
  isActive: { type: Boolean, default: true },
  createdBy: String,
  category: String,
  brand_id: String,
  sub_brand_id: String,
  category_id: String,
  createdAt: { type: Date, default: Date.now },
  lang: String,
  shipment: String,
  catalogueShoot: String,
  socialMedia: String,
  websiteInfographics: String,
  key_word: String,
});

export const Product =
  mongoose.models.productold || mongoose.model("productold", ProductSchema);
