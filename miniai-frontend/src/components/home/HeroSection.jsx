import { useNavigate } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-badge">
        <span className="status-dot"></span>
        Your personal AI assistant
      </div>

      <h1>
        Think better.
        <br />
        <span>Create more.</span>
      </h1>

      <p className="hero-description">
        From learning new things to solving problems and exploring ideas, MiniAI
        is here to help you make things happen.
      </p>

      <button className="start-chat-button" onClick={() => navigate("/chat")}>
        Start a conversation <span>→</span>
      </button>

      <p className="hero-note">Ask anything. Explore everything.</p>
    </section>
  );
}

export default HeroSection;
