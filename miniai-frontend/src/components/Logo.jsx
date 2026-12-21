import { Link } from "react-router-dom";
import "./Logo.css";
function Logo({ variant = "header" }) {
  return (
    <Link to="/" className={`logo-brand logo-${variant}`}>
      <div className="logo-icon">
        <span>✳</span>
      </div>

      <div className="logo-info">
        <h2>MiniAI</h2>
        {variant === "header" && <span>Think beyond the ordinary.</span>}
      </div>
    </Link>
  );
}

export default Logo;
