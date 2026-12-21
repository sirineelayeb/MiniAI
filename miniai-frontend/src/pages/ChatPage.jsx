import { useState } from "react";

import ChatHeader from "../components/ChatHeader";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

import { sendMessage } from "../services/chatService";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (message) => {
    setMessages((previous) => [...previous, { message, sender: "user" }]);

    setLoading(true);

    try {
      const response = await sendMessage(message);

      setMessages((previous) => [
        ...previous,
        {
          message: response.response,
          sender: "ai",
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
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

      <div className="messages-container">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg.message} sender={msg.sender} />
        ))}

        {loading && <p>MiniAI is typing...</p>}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatPage;
