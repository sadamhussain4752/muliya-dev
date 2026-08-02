import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  UserType: String,
  mobilenumber: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  username: String,
  lang: String,
  profile_img: String,
  OTPNumber: Number,
  loyalty_point: { type: Number, default: 0 },
  verified: { type: Boolean, required: true, default: true },
});

userSchema.methods.generateVerificationToken = function () {
  return jwt.sign(
    { ID: this._id },
    process.env.USER_VERIFICATION_TOKEN_SECRET || "secret",
    { expiresIn: "7d" }
  );
};

export const User =
  mongoose.models.User || mongoose.model("User", userSchema);
