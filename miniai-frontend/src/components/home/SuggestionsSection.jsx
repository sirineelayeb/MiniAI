import { useNavigate } from "react-router-dom";
import "./SuggestionsSection.css";

function SuggestionsSection() {
  const navigate = useNavigate();

  const suggestions = [
    {
      icon: "✦",
      title: "Learn something",
      description: "Understand complex topics.",
      prompt: "Explain how artificial intelligence works.",
    },
    {
      icon: "</>",
      title: "Write code",
      description: "Get help with programming.",
      prompt: "Help me understand React hooks.",
    },
    {
      icon: "✎",
      title: "Improve writing",
      description: "Write and improve your text.",
      prompt: "Help me write a professional email.",
    },
    {
      icon: "↗",
      title: "Explore ideas",
      description: "Discover new possibilities.",
      prompt: "Give me some creative project ideas.",
    },
  ];

  return (
    <section className="suggestions-section">
      <h2>What can I help you with?</h2>
      <p>Choose a topic to get started.</p>

      <div className="suggestions-grid">
        {suggestions.map((item) => (
          <button
            key={item.title}
            className="suggestion-card"
            onClick={() =>
              navigate("/chat", { state: { prompt: item.prompt } })
            }
          >
            <span>{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

export default SuggestionsSection;
