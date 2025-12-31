"use client";

type Message = {
  role: "user" | "mimir";
  content: string;
};

export default function ChatMessage({ message }: { message: Message }) {
  const isMimir = message.role === "mimir";

  // Remove markdown asterisks or formatting artifacts
  const cleanText = message.content.replace(/\*\*/g, "");

  return (
    <div className={`chat-message ${isMimir ? "mimir" : "user"}`}>
      <div className="bubble">
        {cleanText}
      </div>
    </div>
  );
}
