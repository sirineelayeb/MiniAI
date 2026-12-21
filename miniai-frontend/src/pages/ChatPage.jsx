import { useEffect, useRef, useState } from "react";

import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

import { sendMessage } from "../services/chatService";

import "./ChatPage.css";

const suggestions = [
  {
    title: "Learn about AI",
    description: "Explain artificial intelligence to me.",
    prompt: "I want to learn artificial intelligence. Where should I start?",
    icon: "✦",
  },
  {
    title: "Explore LLMs",
    description: "Understand how language models work.",
    prompt: "Explain how Large Language Models work.",
    icon: "◈",
  },
  {
    title: "Improve my coding",
    description: "Help me become a better developer.",
    prompt: "Give me a roadmap to improve my programming skills.",
    icon: "⌘",
  },
  {
    title: "Learn something new",
    description: "Discover an interesting tech concept.",
    prompt: "Teach me an interesting concept in computer science.",
    icon: "✧",
  },
];

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async (text) => {
    const message = text.trim();

    if (!message || loading) return;

    const userMessage = {
      id: Date.now(),
      message,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setLoading(true);

    try {
      const response = await sendMessage(message);

      if (!response?.reply) {
        throw new Error("Empty response from AI");
      }

      const aiMessage = {
        id: Date.now() + 1,
        message: response.reply,
        sender: "ai",
      };

      setMessages((previous) => [...previous, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          message: "I'm sorry, something went wrong. Please try again.",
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
          <div className="welcome-section">
            <div className="welcome-icon">✦</div>

            <span className="welcome-label">YOUR AI ASSISTANT</span>

            <h1>
              Hello there,
              <br />
              <span>What shall we explore?</span>
            </h1>

            <p className="welcome-description">
              I'm MiniAI, your personal AI assistant. Ask me anything, explore
              new ideas, or learn something new.
            </p>

            <div className="suggestions-grid">
              {suggestions.map((item) => (
                <button
                  className="suggestion-card"
                  key={item.title}
                  onClick={() => handleSend(item.prompt)}
                  disabled={loading}
                >
                  <span className="suggestion-icon">{item.icon}</span>

                  <span className="suggestion-title">{item.title}</span>

                  <span className="suggestion-description">
                    {item.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="messages-container">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg.message}
                sender={msg.sender}
              />
            ))}

            {loading && (
              <div className="typing-indicator">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-text">MiniAI is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      <ChatInput onSend={handleSend} />

      <p className="chat-disclaimer">
        MiniAI can make mistakes. Verify important information.
      </p>
    </div>
  );
}

export default ChatPage;
