import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./ChatMessage.css";
function ChatMessage({ message, sender }) {
  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ ...props }) => (
              <a {...props} target="_blank" rel="noopener noreferrer" />
            ),
          }}
        >
          {message}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export default ChatMessage;
