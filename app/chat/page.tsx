"use client";

import { useState, useEffect } from "react";
import ChatMessage from "@/components/ChatMessage";
import TypingRune from "@/components/TypingRune";
import { queryMimir } from "@/lib/api";

type Message = {
  role: "user" | "mimir";
  content: string;
};

const STORAGE_KEY = "mimir_chat_history";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔍 DEBUG: check env injection on client
  useEffect(() => {
    console.log("API URL =", process.env.NEXT_PUBLIC_API_URL);
  }, []);

  /* Load history */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  /* Save history */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  async function send() {
    if (!input.trim()) return;

    const newUserMsg = { role: "user", content: input };
    const nextMessages = [...messages, newUserMsg];

    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await queryMimir({
        messages: nextMessages,
      });

      setMessages([
        ...nextMessages,
        { role: "mimir", content: res.answer },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        { role: "mimir", content: "The realms are silent…" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <header className={`mimir-header ${messages.length > 0 ? "fade" : ""}`}>
        <h1 className="mimir-title">MIMIR</h1>
        <p className="mimir-caption">
          Consultant of Gods and Mortals alike
        </p>
      </header>

      <div className="panel">
        <div className="messages">
          {messages.map((m, i) => (
            <ChatMessage key={i} message={m} />
          ))}
          {loading && <TypingRune />}
        </div>

        <div className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask of the Nine Realms..."
          />
          <button onClick={send}>→</button>
        </div>
      </div>
    </div>
  );
}
