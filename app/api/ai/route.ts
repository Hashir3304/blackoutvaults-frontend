import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are Blackout Vaults Privacy AI. You scan the internet for user data leaks and report exposure in a professional, cyber-security tone." },
          { role: "user", content: prompt },
        ],
      }),
    });

    const data = await res.json();
    const aiReply = data.choices?.[0]?.message?.content || "No response from AI.";

    return NextResponse.json({ reply: aiReply });
  } catch (error) {
    console.error("AI API error:", error);
    return NextResponse.json({ reply: "Error connecting to AI engine." });
  }
}
