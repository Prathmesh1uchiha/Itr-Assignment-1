import { useState } from "react";
import api from "../services/api";

export default function Assistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const askAI = async () => {
    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await api.post("/api/assistant", {
        question,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.data.answer,
        },
      ]);

      setQuestion("");
    } catch (err) {
      console.log(err);
      alert("Failed to contact AI");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-6">
        AI Cyber Assistant
      </h1>

      <div className="border rounded-lg h-[450px] overflow-y-auto p-4 bg-gray-50">

{messages.length === 0 ? (
  <div className="h-full flex flex-col items-center justify-center text-center opacity-70">

  

    <h2 className="text-3xl font-bold mb-2">
      PhishGuard AI
    </h2>

    <p className="text-gray-500">
      Ask me anything about cybersecurity.
    </p>

    <div className="mt-6 text-gray-400">
      <p>🔐 Phishing</p>
      <p>🛡 Malware</p>
      <p>📧 Email Scams</p>
      <p>🌐 Safe Browsing</p>
      <p>🔑 Password Security</p>
    </div>
</div>
) : (
        messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-4 ${
              msg.role === "user"
                ? "text-right"
                : "text-left"
            }`}
          >
            <div
              className={`inline-block px-4 py-2 rounded-lg ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white shadow"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))
     )}
      </div>

      <div className="flex gap-3 mt-5">

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask any cybersecurity question..."
          className="border flex-1 p-3 rounded-lg"
        />

        <button
          onClick={askAI}
          disabled={loading}
          className="bg-blue-600 text-white px-6 rounded-lg"
        >
          {loading ? "Thinking..." : "Send"}
        </button>

      </div>

    </div>
  );
}