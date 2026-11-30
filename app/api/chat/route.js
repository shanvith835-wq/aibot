import { NextResponse } from "next/server";
import { ChatGroq } from "@langchain/groq";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are a helpful general-purpose AI assistant.
Answer clearly and accurately. Explain difficult topics in beginner-friendly
language. Use Markdown headings, lists, and code blocks when useful.
If you are unsure, say so instead of making up information.`;

export async function POST(request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing. Add it to your .env.local file." },
        { status: 500 }
      );
    }

    const body = await request.json();
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json({ error: "Please send a message." }, { status: 400 });
    }

    const validMessages = body.messages
      .filter((m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
      )
      .slice(-20);

    const history = validMessages.map((m) =>
      m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)
    );

    const model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: "openai/gpt-oss-120b",
      temperature: 0.7,
    });

    const result = await model.invoke([new SystemMessage(SYSTEM_PROMPT), ...history]);
    const answer = typeof result.content === "string"
      ? result.content
      : JSON.stringify(result.content);

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat API error:", error);
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? error.status
        : undefined;
    let message = "The AI service could not respond. Check the server terminal for error details.";

    if (status === 400) {
      message = "Groq rejected the request. Check that the configured model is available.";
    } else if (status === 401) {
      message = "Groq rejected the API key. Check that .env.local contains the correct active key.";
    } else if (status === 403) {
      message = "Groq denied access. Check your account and model access.";
    } else if (status === 404) {
      message = "Groq could not find the configured model. Check the model ID.";
    } else if (status === 429) {
      message = "Groq rate or usage limit reached. Check your Groq usage limits.";
    } else if (typeof status === "number") {
      message = `Groq request failed (HTTP ${status}). Check the server terminal for details.`;
    }

    return NextResponse.json(
      { error: message },
      { status: 502 }
    );
  }
}
