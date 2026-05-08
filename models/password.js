import mongoose from "mongoose";
const passwordSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  site: String,
  username: String,
  password: {
    iv: String,
    content: String
  }
});

export default mongoose.model("Password", passwordSchema);