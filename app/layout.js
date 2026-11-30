import "./globals.css";

export const metadata = {
  title: "My AI Chatbot",
  description: "A general-purpose chatbot built with LangChain.js and Groq.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
