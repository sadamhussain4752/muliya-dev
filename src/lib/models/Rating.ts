import mongoose from "mongoose";

const RatingSchema = new mongoose.Schema(
  {
    productId: String,
    userId: String,
    rating: { type: Number, required: true },
    comment: String,
  },
  { timestamps: true }
);

export const Rating =
  mongoose.models.Rating || mongoose.model("Rating", RatingSchema);
