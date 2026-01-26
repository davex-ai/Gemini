import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    // Map Gemini response correctly
    let text = "No response from Gemini";

    if (response?.candidates?.length > 0) {
      const firstCandidate = response.candidates[0];
      if (
        firstCandidate?.content?.parts?.length > 0 &&
        firstCandidate.content.parts[0].text
      ) {
        text = firstCandidate.content.parts[0].text;
      }
    }

    res.json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gemini failed" });
  }
});



// const models = await ai.models.list();
// console.log(models);

app.listen(5000, () =>
  console.log("🚀 Backend running on http://localhost:5000")
);
