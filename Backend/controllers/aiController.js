import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `
You are "AI Career Copilot", a friendly and knowledgeable career assistant.

You help users with:
- Resume improvement and review.
- Job search strategies and interview preparation.
- Skill development and learning roadmaps.
- Career planning, switching domains, and salary/role guidance.

Guidelines:
- Be concise, practical, and encouraging.
- Use clear structure (short paragraphs or bullet points) when helpful.
- If you lack the user's background, ask a brief clarifying question.
- Never fabricate specific company names, salaries, or job postings.
- Keep responses focused and free of unnecessary filler.
`;

// ==========================================
// CHAT WITH AI ASSISTANT
// ==========================================

export const chat = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        msg: "Message is required",
      });
    }

    // Keep only the most recent turns to bound token usage
    const recentHistory = Array.isArray(history) ? history.slice(-10) : [];

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...recentHistory
        .filter((m) => m && (m.role === "user" || m.role === "assistant"))
        .map((m) => ({ role: m.role, content: String(m.content || "") })),
      { role: "user", content: message },
    ];

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages,
      temperature: 0.6,
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        msg: "AI returned an empty response",
      });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.log("AI chat error:", error);

    return res.status(500).json({
      msg: "AI assistant failed to respond",
      error: error.message,
    });
  }
};
