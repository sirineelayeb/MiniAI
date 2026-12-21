import { useNavigate } from "react-router-dom";
import "./SuggestionsSection.css";

function SuggestionsSection() {
  const navigate = useNavigate();

  const suggestions = [
    {
      icon: "✦",
      title: "Learn something",
      description: "Understand complex topics in simple words.",
      prompt: "Explain how artificial intelligence works.",
    },
    {
      icon: "</>",
      title: "Write code",
      description: "Get help with programming and debugging.",
      prompt: "Help me understand React hooks.",
    },
    {
      icon: "✎",
      title: "Improve writing",
      description: "Write, rewrite, and improve your text.",
      prompt: "Help me write a professional email.",
    },
    {
      icon: "↗",
      title: "Explore ideas",
      description: "Brainstorm ideas and find new perspectives.",
      prompt: "Give me some creative project ideas.",
    },
  ];

  return (
    <section className="suggestions-section">
      <div className="section-heading">
        <div>
          <span className="section-label">DISCOVER MINIAI</span>
          <h2>What can I help you with?</h2>
        </div>
        <p>Here are a few ways to get started.</p>
      </div>

      <div className="suggestions-grid">
        {suggestions.map((item) => (
          <button
            className="suggestion-card"
            key={item.title}
            onClick={() =>
              navigate("/chat", {
                state: { prompt: item.prompt },
              })
            }
          >
            <span className="suggestion-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="suggestion-prompt">{item.prompt}</span>
            <span className="card-arrow">↗</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default SuggestionsSection;
