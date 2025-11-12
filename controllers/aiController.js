import File from "../models/File.js";
import dotenv from "dotenv";

dotenv.config();

export const generateFileInsights = async (req, res) => {
  const fileId = req.params.fileId;

  if (!fileId)
    return res.status(400).json({ success: false, message: "File ID is required" });

  try {
    const file = await File.findById(fileId).lean();
    if (!file)
      return res.status(404).json({ success: false, message: "File not found" });

    const prompt = `
You are an expert teaching assistant.
Given this study material metadata: ${JSON.stringify(file)}

Return valid JSON only:
{
  "summary": "3–5 sentence concise explanation",
  "keyPoints": ["point1","point2","point3"],
  "quiz": [
    {"question": "Q1 text", "answer": "A1 text"},
    {"question": "Q2 text", "answer": "A2 text"}
  ]
}
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AI_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 400,
        temperature: 0.6,
      }),
    });

    if (!response.ok) throw new Error(`OpenRouter API error: ${response.status}`);

    const data = await response.json();
    const rawText = data?.choices?.[0]?.message?.content || "";
    let parsedOutput;
    try { parsedOutput = JSON.parse(rawText); } 
    catch { parsedOutput = { raw: rawText }; }

    return res.status(200).json({ success: true, data: parsedOutput });
  } catch (err) {
    console.error("AI Generation Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Failed to generate AI summary/quiz",
      error: err.message,
    });
  }
};
