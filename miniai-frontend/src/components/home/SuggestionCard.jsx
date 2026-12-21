import "./SuggestionCard.css";

function SuggestionCard({ icon, title, description, onClick }) {
  return (
    <button className="suggestion-card" onClick={onClick} type="button">
      <span className="suggestion-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </button>
  );
}

export default SuggestionCard;
