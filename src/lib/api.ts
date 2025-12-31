// src/lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL!;


export async function queryMimir({
  messages,
  persona,
  mode,
}: {
  messages: { role: "user" | "mimir"; content: string }[];
  persona: string;
  mode: string;
}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages,
        persona,
        mode,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error("API error");
    }

    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}
