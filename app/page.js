"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const updated = [...messages, { role: "user", content: text }];
    setMessages(updated);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const responseText = await response.text();
      let data;
      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(
          `The server returned a non-JSON response (HTTP ${response.status}). Restart the dev server and check its terminal for errors.`
        );
      }

      if (!response.ok) {
        throw new Error(data.error || `Chat request failed (HTTP ${response.status}).`);
      }
      if (typeof data.answer !== "string") {
        throw new Error("The chat API returned an invalid response. Check the server terminal.");
      }

      setMessages([
        ...updated,
        { role: "assistant", content: data.answer },
      ]);
    } catch (err) {
      setError(err.message || "Could not contact the AI service.");
    } finally {
      setLoading(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setInput("");
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white">
      <div className="mx-auto flex min-h-[90vh] max-w-3xl flex-col">
        <header className="mb-6 flex items-center justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-3xl font-bold text-blue-400">My AI Chatbot</h1>
            <p className="mt-1 text-sm text-slate-400">Powered by LangChain.js + Groq</p>
          </div>
          <button onClick={startNewChat} className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800">
            + New chat
          </button>
        </header>

        <section className="flex-1 space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-4">
          {messages.length === 0 && (
            <div className="flex h-full min-h-72 items-center justify-center text-center text-slate-400">
              <div>
                <div className="mb-3 text-4xl">✦</div>
                <p className="text-xl text-white">Hello! What can I help you with?</p>
                <p className="mt-2 text-sm">Ask me about coding, science, study, or anything else.</p>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <article key={index} className={`rounded-xl p-4 ${message.role === "user" ? "ml-8 bg-blue-900/60" : "mr-8 bg-slate-800"}`}>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                {message.role === "user" ? "You" : "AI assistant"}
              </p>
              <div className="markdown-content break-words text-sm leading-7">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            </article>
          ))}

          {loading && <p className="animate-pulse text-sm text-blue-300">AI is thinking...</p>}
          {error && <p role="alert" className="rounded-lg border border-red-800 bg-red-950/50 p-3 text-sm text-red-200">{error}</p>}
        </section>

        <form onSubmit={sendMessage} className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your message..."
            aria-label="Message"
            className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
          />
          <button disabled={loading || !input.trim()} className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50">
            Send
          </button>
        </form>
        <p className="mt-3 text-center text-xs text-slate-500">AI can make mistakes. Verify important information.</p>
      </div>
    </main>
  );
}
