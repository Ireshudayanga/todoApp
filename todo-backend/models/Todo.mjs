// models/Todo.mjs
import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
    owner: { type: String, default: null, trim: true, lowercase: true }, // 👈 normalize
  },
  { timestamps: true }
);

export default mongoose.model("Todo", TodoSchema);
