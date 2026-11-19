import express from "express";
import cors from "cors";

import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("AI 서버 정상 실행");
});

app.post("/api/ask", async (req, res) => {
  const { question } = req.body;
  console.log("React에서 받은 질문: ", question);
  if (!question) {
    return res.status(400).json({ error: "질문이 제공되지 않았습니다." });
  }
  try {
    const response = await openai.responses.create({
      model: "gpt-6-astra",
      instructions: "학생을 위한 학습 도우미. 이해하기 쉽게 설명합니다.",
      input: question.trim(),
    });

    res.json({ answer: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI 서버와 통신 중 오류가 발생했습니다." });
  }
});
