import { useNavigate } from "react-router-dom";
import "./HomeNavbar.css";
import Logo from "../Logo";

function HomeNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="home-navbar">
      <Logo variant="home" />

      <button className="nav-chat-button" onClick={() => navigate("/chat")}>
        Open chat <span>→</span>
      </button>
    </nav>
  );
}

export default HomeNavbar;
