import { useEffect, useRef, useState } from "react";

import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import SuggestionCard from "../components/home/SuggestionCard";
import { sendMessage } from "../services/chatService";

import "./ChatPage.css";

const suggestions = [
  {
    title: "Explore Artificial Intelligence",
    description: "Discover AI concepts and how they work.",
    prompt: "I want to learn artificial intelligence. Where should I start?",
    icon: "✦",
  },
  {
    title: "Understand LLMs",
    description: "Explore how language models work.",
    prompt: "Explain how Large Language Models work.",
    icon: "◈",
  },
  {
    title: "Improve My Coding",
    description: "Become a more confident developer.",
    prompt: "Give me a roadmap to improve my programming skills.",
    icon: "⌘",
  },
  {
    title: "Discover Something New",
    description: "Explore interesting technology concepts.",
    prompt: "Teach me an interesting concept in computer science.",
    icon: "✧",
  },
];

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (text) => {
    const message = text.trim();

    if (!message || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), message, sender: "user" },
    ]);

    setLoading(true);

    try {
      const response = await sendMessage(message);

      if (!response?.reply) {
        throw new Error("Empty response from AI");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          message: response.reply,
          sender: "ai",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          message: "Something went wrong. Please try again.",
          sender: "ai",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <ChatHeader />

      <main className="chat-main">
        {messages.length === 0 ? (
          <section className="welcome-section">
            <h1>
              Learn. Explore.
              <br />
              <span>Think beyond.</span>
            </h1>

            <p className="welcome-description">
              Welcome to MiniAI. Explore artificial intelligence, understand
              complex concepts, and grow your knowledge.
            </p>

            <div className="suggestions-heading">
              <span>Choose a topic to explore</span>
            </div>

            <div className="suggestions-grid">
              {suggestions.map((item) => (
                <SuggestionCard
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  onClick={() => handleSend(item.prompt)}
                />
              ))}
            </div>
          </section>
        ) : (
          <section className="messages-container">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg.message}
                sender={msg.sender}
              />
            ))}

            {loading && (
              <div className="typing-indicator">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-text">MiniAI is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </section>
        )}
      </main>

      <ChatInput onSend={handleSend} loading={loading} />

      <p className="chat-disclaimer">
        MiniAI can make mistakes. Verify important information.
      </p>
    </div>
  );
}

export default ChatPage;
