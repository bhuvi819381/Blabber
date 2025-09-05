import { Schema, model, models } from "mongoose";

const PostSchema = new Schema(
  {
    title: String,
    content: String,
    author: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default models.Post || model("Post", PostSchema);
