import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a title for this Book"],
  },
  author: {
    type: String,
    required: [true, "Please Provide an author for this Book"],
  },
  description: {
    type: String,
  },
});

export default mongoose.models.Book || mongoose.model("Book", BookSchema);
