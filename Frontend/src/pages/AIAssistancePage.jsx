import React, { useEffect, useRef, useState } from "react";

const API = "http://localhost:3001";

const SUGGESTIONS = [
  "How can I improve my resume?",
  "What skills should I learn next?",
  "How do I prepare for a technical interview?",
];

const AIAssistancePage = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI Career Copilot. Ask me anything about resumes, skills, interviews, or job searching.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    setError("");
    setInput("");

    const history = messages;
    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const response = await fetch(`${API}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message: content, history }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "The assistant could not respond.");
        return;
      }

      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      console.log("AI chat error:", err);
      setError("Something went wrong while contacting the assistant.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">
      {/* Header */}
      <section className="mb-8">
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider">
          AI Assistance
        </p>

        <h1 className="text-4xl font-bold mt-1">Career Copilot Chat</h1>

        <p className="text-slate-400 mt-2">
          Get instant guidance on your resume, skills, and job search.
        </p>
      </section>

      {/* Chat window */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl flex flex-col h-[60vh] min-h-[420px]">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                    : "bg-white/[0.06] border border-white/10 text-slate-200"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 text-sm bg-white/[0.06] border border-white/10 text-slate-400">
                Thinking...
              </div>
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-6 pb-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 transition disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-white/10 p-4">
          {error && (
            <p className="text-xs text-amber-300 mb-2">{error}</p>
          )}

          <div className="flex items-end gap-3">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your career question..."
              className="flex-1 resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-blue-400/50"
            />

            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIAssistancePage;
