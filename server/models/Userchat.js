import mongoose from "mongoose";

const userChatSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  password: { type: String, required: true, minlength: 6 },
  profilePic: { type: String, default: "" },
  bio: { type: String },
}, { timestamps: true });

const Userchat = mongoose.model("Userchat", userChatSchema);

export default Userchat;
