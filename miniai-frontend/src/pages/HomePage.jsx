import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1>Welcome to MiniAI</h1>
      <p>Your personal AI assistant.</p>

      <button onClick={() => navigate("/chat")}>Start chatting</button>
    </div>
  );
}

export default HomePage;
