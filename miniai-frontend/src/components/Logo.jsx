import { Link } from "react-router-dom";
import "./Logo.css";

function Logo() {
  return (
    <Link to="/" className="logo-brand">
      <img src="/message-bot.png" alt="MiniAI logo" />
      <h2>MiniAI</h2>
    </Link>
  );
}

export default Logo;
