import "./SuggestionCard.css";

function SuggestionCard({ icon, title, description, prompt, onClick }) {
  return (
    <button className="suggestion-card" onClick={onClick}>
      <span className="suggestion-icon">{icon}</span>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="suggestion-prompt">{prompt}</span>

      <span className="card-arrow">↗</span>
    </button>
  );
}

export default SuggestionCard;
