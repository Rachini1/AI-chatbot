// models/User.js
import mongoose from "mongoose";
import { randomUUID } from "crypto";

// Chat subdocument schema
const chatSchema = new mongoose.Schema({
  id: {
    type: String,
    default: () => randomUUID(), // use a function to generate new UUID for each chat
  },
  role: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

// User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  chats: [chatSchema], // array of chat subdocuments
});

// Export the model
const User = mongoose.model("User", userSchema);
export default User;