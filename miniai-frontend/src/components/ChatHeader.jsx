import { FiActivity } from "react-icons/fi";
import Logo from "./Logo";
import "./ChatHeader.css";

function ChatHeader() {
  return (
    <header className="chat-header">
      <Logo variant="header" />

      <div className="header-status">
        <FiActivity />
        <span>AI Assistant</span>
      </div>
    </header>
  );
}

export default ChatHeader;
