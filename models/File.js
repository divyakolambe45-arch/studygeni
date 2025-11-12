import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    subject: String,
    fileUrl: { type: String, required: true },
    originalName: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const File = mongoose.model("File", fileSchema);
export default File;
