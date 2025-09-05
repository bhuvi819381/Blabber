import { Schema, model, models } from "mongoose";

const CommentSchema = new Schema(
  {
    content: String,
    author: { type: Schema.Types.ObjectId, ref: "User" },
    post: { type: Schema.Types.ObjectId, ref: "Post" },
  },
  { timestamps: true }
);

export default models.Comment || model("Comment", CommentSchema);
