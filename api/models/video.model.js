import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: false },
  filename: { type: String, required: true },
  fileUrl: { type: String, required: false },
  uploadedBy: { type: String,required:false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Video", videoSchema);
