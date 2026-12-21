import { useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import "./ChatInput.css";

function ChatInput({ onSend, loading = false }) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) return;

    onSend(trimmedMessage);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input-wrapper">
      <div className="chat-input">
        <textarea
          placeholder="Message MiniAI..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={loading}
        />

        <button
          className="send-button"
          onClick={handleSend}
          disabled={!message.trim() || loading}
          aria-label="Send message"
        >
          <FiArrowUp />
        </button>
      </div>

      <p className="input-hint">
        Press <kbd>Enter</kbd> to send · <kbd>Shift + Enter</kbd> for a new line
      </p>
    </div>
  );
}

export default ChatInput;
