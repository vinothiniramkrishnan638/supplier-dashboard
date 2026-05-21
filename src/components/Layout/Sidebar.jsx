import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "⊞", path: "/supplier/dashboard" },
  { id: "stock", label: "Stock List", icon: "📦", path: "/supplier/stock" },
  { id: "add-product", label: "Add Product", icon: "＋", path: "/supplier/add-product" },
  { id: "requests", label: "Vendor Requests", icon: "📋", path: "/supplier/requests" },
  { id: "profile", label: "Profile", icon: "👤", path: "/supplier/profile" },
];

function Sidebar({ activePage }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <aside style={{
      width: "240px",
      height: "100vh",
      background: "#0b1120",
      borderRight: "1px solid #1a2540",
      display: "flex",
      flexDirection: "column",
      position: "sticky",
      top: 0,
    }}>
      <div className="sidebar-brand">
        <span className="sidebar-logo">◈</span>
        <span className="sidebar-name">BizConnect</span>
      </div>

      <div className="sidebar-section-label">Supplier Panel</div>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
            {activePage === item.id && <span className="active-bar" />}
          </li>
        ))}
      </ul>

      <div className="sidebar-bottom">
        <button className="sidebar-logout" onClick={() => { logout(); navigate("/"); }}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;