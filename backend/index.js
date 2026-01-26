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

    // Safe way to get the text
    let text = "No response from Gemini";

    if (response?.output?.length > 0) {
      const firstOutput = response.output[0];
      if (firstOutput?.content?.length > 0) {
        text = firstOutput.content[0].text;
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
