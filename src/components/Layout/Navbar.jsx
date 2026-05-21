import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

function Navbar({ pageTitle, onMenuToggle }) {
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="hamburger" onClick={onMenuToggle}>
          ☰
        </button>
        <div className="navbar-page-title">{pageTitle}</div>
      </div>

      <div className="navbar-right">
        <div className="navbar-notification">
          <span className="notif-icon">🔔</span>
          <span className="notif-badge">3</span>
        </div>

        <div className="navbar-user" onClick={() => setDropdownOpen(!dropdownOpen)}>
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">Supplier</span>
          </div>
          <span className="dropdown-arrow">{dropdownOpen ? "▲" : "▼"}</span>
        </div>

        {dropdownOpen && (
          <div className="navbar-dropdown">
            <div className="dropdown-header">
              <div className="dropdown-name">{user?.name}</div>
              <div className="dropdown-business">{user?.businessName}</div>
            </div>
            <div className="dropdown-divider" />
            <div className="dropdown-item">👤 My Profile</div>
            <div className="dropdown-item">⚙️ Settings</div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
