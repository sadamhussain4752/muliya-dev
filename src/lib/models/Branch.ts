import mongoose from "mongoose";

const BranchSchema = new mongoose.Schema({
  name: String,
  address: String,
  phone: String,
  googleMapsUrl: { type: String, default: "" },
  image: { type: String, default: "" },
  description: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
  createdBy: String,
  createdAt: { type: Date, default: Date.now },
});

export const Branch =
  mongoose.models.Branch || mongoose.model("Branch", BranchSchema);
