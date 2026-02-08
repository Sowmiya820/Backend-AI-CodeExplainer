import Explanation from '../models/Explanation.js';
import fetch from 'node-fetch'; // only needed if Node <18

export const explainCode = async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({ success: false, message: "Code and language are required" });
    }

    const prompt = `
You are an expert software engineer and code explainer.
Explain the following ${language} code in simple terms.

Code:
${code}

Explain step by step and keep it beginner-friendly.
`;

    // ✅ Use correct Ollama endpoint
    const response = await fetch('http://localhost:11434/v1/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'codellama',
        prompt: prompt,
        max_tokens: 512
      }),
    });

    if (!response.ok) throw new Error('AI model failed to respond');

    const data = await response.json();

    // data.choices[0].text contains explanation
    const explanationText = data?.choices?.[0]?.text || "AI did not return explanation";

    const explanation = await Explanation.create({ code, language, explanation: explanationText });

    return res.status(200).json({
      success: true,
      explanation: explanation.explanation,
      id: explanation._id,
      createdAt: explanation.createdAt
    });

  } catch (error) {
    console.error("Explain error:", error.message);
    res.status(500).json({ success: false, message: "Server error while explaining code" });
  }
};
