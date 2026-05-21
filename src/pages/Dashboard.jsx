import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import { products, vendorRequests, recentActivity } from "../data/dummyData";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    overallStock: 0,
    pendingRequests: 0,
  });

  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const totalProducts = products.length;
    const overallStock = products.reduce((sum, p) => sum + p.stock, 0);
    const pendingRequests = vendorRequests.filter((r) => r.status === "Pending").length;

    setStats({ totalProducts, overallStock, pendingRequests });
    setActivity(recentActivity);
  }, []);

  const summaryCards = [
    {
      label: "Total Products",
      value: stats.totalProducts,
      icon: "📦",
      color: "indigo",
      sub: "Active listings",
    },
    {
      label: "Overall Stock",
      value: stats.overallStock,
      icon: "🏭",
      color: "green",
      sub: "Units available",
    },
    {
      label: "Pending Requests",
      value: stats.pendingRequests,
      icon: "📋",
      color: "amber",
      sub: "Awaiting approval",
    },
    {
      label: "Low Stock Items",
      value: products.filter((p) => p.status === "Low Stock").length,
      icon: "⚠️",
      color: "red",
      sub: "Need restock",
    },
  ];

  const getActivityDot = (type) => {
    if (type === "request") return "dot-blue";
    if (type === "warning") return "dot-amber";
    if (type === "success") return "dot-green";
    return "dot-gray";
  };

  return (
    <Layout activePage="dashboard" pageTitle="Dashboard">
      <div className="dashboard-page">
        <div className="page-header">
          <h2 className="page-title">Overview</h2>
          <p className="page-sub">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="cards-grid">
          {summaryCards.map((card, index) => (
            <div key={index} className={`summary-card card-${card.color}`}>
              <div className="card-top">
                <div className="card-icon">{card.icon}</div>
                <div className="card-value">{card.value}</div>
              </div>
              <div className="card-label">{card.label}</div>
              <div className="card-sub">{card.sub}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-bottom">
          <div className="activity-panel">
            <div className="panel-header">
              <h3 className="panel-title">Recent Activity</h3>
              <span className="panel-count">{activity.length} events</span>
            </div>

            <ul className="activity-list">
              {activity.map((item) => (
                <li key={item.id} className="activity-item">
                  <span className={`activity-dot ${getActivityDot(item.type)}`} />
                  <div className="activity-body">
                    <p className="activity-action">{item.action}</p>
                    <span className="activity-time">{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="stock-panel">
            <div className="panel-header">
              <h3 className="panel-title">Stock Status</h3>
            </div>

            <div className="stock-summary">
              {[
                {
                  label: "In Stock",
                  count: products.filter((p) => p.status === "In Stock").length,
                  color: "green",
                },
                {
                  label: "Low Stock",
                  count: products.filter((p) => p.status === "Low Stock").length,
                  color: "amber",
                },
                {
                  label: "Out of Stock",
                  count: products.filter((p) => p.status === "Out of Stock").length,
                  color: "red",
                },
              ].map((row, i) => (
                <div key={i} className="stock-row">
                  <div className="stock-row-left">
                    <span className={`stock-dot dot-${row.color}`} />
                    <span className="stock-row-label">{row.label}</span>
                  </div>
                  <span className={`stock-row-count count-${row.color}`}>{row.count}</span>
                </div>
              ))}
            </div>

            <div className="panel-header" style={{ marginTop: "24px" }}>
              <h3 className="panel-title">Top Products</h3>
            </div>

            <div className="top-products">
              {products.slice(0, 4).map((p) => (
                <div key={p.id} className="top-product-row">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="top-product-img"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/32x32/1e293b/64748b?text=P";
                    }}
                  />
                  <div className="top-product-info">
                    <span className="top-product-name">{p.name}</span>
                    <span className="top-product-stock">{p.stock} units</span>
                  </div>
                  <span className="top-product-price">₹{p.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
