import { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { vendorRequests as initialRequests } from "../data/dummyData";
import "./VendorRequests.css";

function VendorRequests() {
  const [requests, setRequests] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    setRequests(initialRequests);
  }, []);

  const handleApprove = (id) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
  };

  const handleReject = (id) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r))
    );
  };

  const filteredRequests =
    filterStatus === "All"
      ? requests
      : requests.filter((r) => r.status === filterStatus);

  const getStatusClass = (status) => {
    if (status === "Approved") return "status-approved";
    if (status === "Rejected") return "status-rejected";
    return "status-pending";
  };

  const counts = {
    All: requests.length,
    Pending: requests.filter((r) => r.status === "Pending").length,
    Approved: requests.filter((r) => r.status === "Approved").length,
    Rejected: requests.filter((r) => r.status === "Rejected").length,
  };

  return (
    <Layout activePage="requests" pageTitle="Vendor Requests">
      <div className="requests-page">
        <div className="page-header">
          <h2 className="page-title">Vendor Requests</h2>
          <p className="page-sub">Manage incoming requests from vendors</p>
        </div>

        <div className="requests-tabs">
          {["All", "Pending", "Approved", "Rejected"].map((tab) => (
            <button
              key={tab}
              className={`req-tab ${filterStatus === tab ? "active" : ""}`}
              onClick={() => setFilterStatus(tab)}
            >
              {tab}
              <span className="tab-count">{counts[tab]}</span>
            </button>
          ))}
        </div>

        <div className="requests-list">
          {filteredRequests.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p className="empty-text">No {filterStatus.toLowerCase()} requests</p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div key={req.id} className="request-card">
                <div className="request-card-left">
                  <div className="vendor-avatar">
                    {req.vendorName.charAt(0)}
                  </div>
                  <div className="request-info">
                    <div className="vendor-name">{req.vendorName}</div>
                    <div className="vendor-meta">
                      {req.business} · {req.location}
                    </div>
                  </div>
                </div>

                <div className="request-card-mid">
                  <div className="request-product">📦 {req.product}</div>
                  <div className="request-qty">Qty: {req.quantity} units</div>
                </div>

                <div className="request-card-right">
                  <div className="request-date">{req.requestedOn}</div>
                  <span className={`req-status ${getStatusClass(req.status)}`}>
                    {req.status}
                  </span>
                </div>

                {req.status === "Pending" && (
                  <div className="request-actions">
                    <button
                      className="btn-approve"
                      onClick={() => handleApprove(req.id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => handleReject(req.id)}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

export default VendorRequests;
