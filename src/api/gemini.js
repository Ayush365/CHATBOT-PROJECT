import axios from "axios";

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const sendToGemini = async (message) => {
  try {
    if (!API_KEY || API_KEY === "PASTE_YOUR_GEMINI_API_KEY_HERE") {
      return "Please add your Gemini API key in the .env file.";
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    const response = await axios.post(url, {
      contents: [
        {
          parts: [{ text: message }]
        }
      ]
    });

    return response?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
  } catch (error) {
    console.log("Gemini API error:", error.response?.data || error);
    return "Something went wrong while getting AI response.";
  }
};