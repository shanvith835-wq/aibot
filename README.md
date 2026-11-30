# My AI Chatbot

A simple general-purpose AI chatbot built with Next.js, React, Tailwind CSS, LangChain.js, and Groq (Llama). It is not using Google Gemini.

## Requirements
- Node.js 18.17 or newer
- A Groq API key: https://console.groq.com/keys

## Run in VS Code
1. Extract this ZIP file.
2. Open the extracted `my-ai-chatbot` folder in VS Code.
3. Open Terminal > New Terminal.
4. Install packages:

   ```bash
   npm install
   ```

5. Create a file named `.env.local` in the project root (same level as `package.json`). You can copy `.env.example` and rename the copy to `.env.local`.
6. Add your own key:

   ```env
   GROQ_API_KEY=your_actual_groq_api_key
   ```

   Replace the placeholder with a valid key from https://console.groq.com/keys. Do not use the placeholder from `.env.example` as a real key.

7. Restart the dev server if it was already running, then start the app:

   ```bash
   npm run dev
   ```

8. Open http://localhost:3000

## Features
- General-purpose AI answers using Groq GPT-OSS 120B
- LangChain.js model integration
- Conversation history sent with each request (current chat)
- System prompt
- Markdown response rendering
- Loading indicator and API error messages
- New chat button
- Responsive Tailwind CSS interface

## GitHub security
Do not upload `.env.local` or your real API key. The `.gitignore` file excludes it. You may upload `.env.example`.

## Main files
- `app/page.js` - chatbot interface and conversation state
- `app/api/chat/route.js` - secure server-side LangChain API route
- `app/globals.css` - styles
- `app/layout.js` - root layout and page metadata
