import axios from "axios";
import User from "../models/User.js";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export const generateChatCompletion = async (req, res, next) => {
  const { message } = req.body;

  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user)
      return res.status(401).json({ message: "User not registered OR Token malfunctioned" });

    const chats = user.chats.map((c) => ({ role: c.role, content: c.content }));
    chats.push({ role: "user", content: message });
    user.chats.push({ role: "user", content: message });

    const response = await axios.post(
      GROQ_ENDPOINT,
      {
        model: "llama-3.3-70b-versatile",
        messages: chats,
        max_tokens: 300,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const aiMessage = {
      role: "assistant",
      content: response.data.choices[0].message.content.trim(),
    };

    user.chats.push(aiMessage);
    await user.save();

    return res.status(200).json({ chats: user.chats });
  } catch (error) {
    console.log("Groq API Error:", error.response?.data || error.message);
    return res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

export const sendChatsToUser = async (req, res, next) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user)
      return res.status(401).send("User not registered OR Token malfunctioned");
    if (user._id.toString() !== res.locals.jwtData.id)
      return res.status(401).send("Permissions didn't match");

    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};

export const deleteChats = async (req, res, next) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user)
      return res.status(401).send("User not registered OR Token malfunctioned");
    if (user._id.toString() !== res.locals.jwtData.id)
      return res.status(401).send("Permissions didn't match");

    user.chats = [];
    await user.save();

    return res.status(200).json({ message: "OK" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "ERROR", cause: error.message });
  }
};