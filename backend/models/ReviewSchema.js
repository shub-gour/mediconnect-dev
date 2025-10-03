import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
  doctor: { type: mongoose.Types.ObjectId, ref: "Doctor", required: true },
  user: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  rating: { type: Number, required: true },
  comment: { type: String },
}, { timestamps: true });

const Review = mongoose.models.Review || mongoose.model("Review", ReviewSchema);
export default Review;
  