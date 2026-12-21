function ChatMessage({ message, sender }) {
  return (
    <div className={`message ${sender}`}>
      <strong>{sender === "user" ? "You" : "MiniAI"}</strong>

      <p>{message}</p>
    </div>
  );
}

export default ChatMessage;
