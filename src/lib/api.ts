const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000/query";

export async function queryMimir({
  messages,
  persona = "default",
  mode = "factual",
}: {
  messages: { role: "user" | "mimir"; content: string }[];
  persona?: string;
  mode?: string;
}) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages,
      persona,
      mode,
    }),
  });

  if (!res.ok) {
    throw new Error("Backend error");
  }

  return res.json();
}
