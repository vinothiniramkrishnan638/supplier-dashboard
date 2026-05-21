import { useState } from "react";
import Layout from "../components/Layout/Layout";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...user });
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be exactly 10 digits.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    }
    return newErrors;
  };

  const handleSave = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    updateUser(formData);
    setEditMode(false);
    setSaved(true);
    setErrors({});
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCancel = () => {
    setFormData({ ...user });
    setEditMode(false);
    setErrors({});
  };

  const profileFields = [
    { label: "Full Name",     key: "name",        type: "text"  },
    { label: "Mobile Number", key: "mobile",       type: "tel"   },
    { label: "Email Address", key: "email",        type: "email" },
    { label: "Business Name", key: "businessName", type: "text"  },
    { label: "Location",      key: "location",     type: "text"  },
  ];

  return (
    <Layout activePage="profile" pageTitle="My Profile">
      <div className="profile-page">
        <div className="page-header">
          <h2 className="page-title">My Profile</h2>
          <p className="page-sub">View and manage your supplier account</p>
        </div>

        <div className="profile-layout">
          <div className="profile-avatar-panel">
            <div className="big-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="avatar-name">{user?.name}</div>
            <div className="avatar-role">Supplier</div>
            <div className="avatar-joined">Member since {user?.joinedDate}</div>
            <div className="avatar-stats">
              {[
                { label: "Products", value: "8" },
                { label: "Requests", value: "5" },
                { label: "Approved", value: "2" },
              ].map((stat, i) => (
                <div key={i} className="avatar-stat">
                  <span className="avatar-stat-val">{stat.value}</span>
                  <span className="avatar-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-details-panel">
            <div className="details-header">
              <h3 className="details-title">Account Details</h3>
              {!editMode ? (
                <button className="btn-edit" onClick={() => setEditMode(true)}>
                  ✏️ Edit Profile
                </button>
              ) : (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn-cancel" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="btn-save" onClick={handleSave}>
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            {saved && (
              <div className="save-toast">✓ Profile updated successfully</div>
            )}

            <div className="details-form">
              {profileFields.map((field) => (
                <div key={field.key} className="detail-group">
                  <label className="detail-label">{field.label}</label>
                  {editMode ? (
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
                      <input
                        type={field.type}
                        name={field.key}
                        className="detail-input"
                        value={formData[field.key] || ""}
                        onChange={handleChange}
                        maxLength={field.key === "mobile" ? 10 : undefined}
                        placeholder={field.key === "mobile" ? "Enter 10 digit mobile number" : ""}
                      />
                      {errors[field.key] && (
                        <span style={{
                          fontSize: "11.5px",
                          color: "#f87171",
                          marginTop: "2px"
                        }}>
                          {errors[field.key]}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="detail-value">{user?.[field.key] || "—"}</div>
                  )}
                </div>
              ))}

              <div className="detail-group">
                <label className="detail-label">Role</label>
                <div className="detail-value">
                  <span className="role-chip">Supplier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;