"use client";
import { useState } from "react";

export default function VaultAIWidget() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!msg.trim()) return;
    setLoading(true);
    const res = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    setChat([...chat, `🧑‍💻 ${msg}`, `🤖 ${data.reply}`]);
    setMsg("");
    setLoading(false);
  }

  return (
    <div className="fixed bottom-6 right-6 bg-black/90 text-white p-4 rounded-2xl w-96 border border-yellow-400 shadow-lg">
      <h2 className="font-bold text-yellow-400 mb-2">🛡 Vault AI Chat</h2>
      <div className="h-64 overflow-y-auto mb-2 text-sm space-y-1">
        {chat.map((c, i) => (
          <p key={i}>{c}</p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Ask VaultAI..."
          className="flex-1 p-2 rounded bg-zinc-800 border border-zinc-700"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-yellow-400 text-black px-3 py-2 rounded font-semibold hover:bg-yellow-300"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
