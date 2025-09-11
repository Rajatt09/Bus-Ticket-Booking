import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar";
import { User, Mail, Calendar, Shield, Edit3, Save, X } from "lucide-react";
import "./Profile.css";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      // TODO: Implement API call to update profile
      console.log("Updating profile:", formData);
      setIsEditing(false);
      // Show success message
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
    });
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="profile-container">
        <Navbar />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <Navbar />

      <div className="profile-content">
        <div className="profile-header">
          <div className="profile-avatar">
            <User className="avatar-icon" />
          </div>
          <div className="profile-title">
            <h1>My Profile</h1>
            <p>Manage your account information</p>
          </div>
        </div>

        <div className="profile-card">
          <div className="card-header">
            <h2>Personal Information</h2>
            {/* {!isEditing ? (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                <Edit3 className="edit-icon" />
                Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button className="save-btn" onClick={handleSave}>
                  <Save className="save-icon" />
                  Save
                </button>
                <button className="cancel-btn" onClick={handleCancel}>
                  <X className="cancel-icon" />
                  Cancel
                </button>
              </div>
            )} */}
          </div>

          <div className="profile-fields">
            <div className="field-group">
              <label className="field-label">
                <User className="field-icon" />
                User Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="field-input"
                  placeholder="Enter your full name"
                />
              ) : (
                <div className="field-value">
                  {user?.email ? user.email.split("@")[0] : "Not provided"}
                </div>
              )}
            </div>

            <div className="field-group">
              <label className="field-label">
                <Mail className="field-icon" />
                Email Address
              </label>
              <div className="field-value">{user.email}</div>
              <span className="field-note">Email cannot be changed</span>
            </div>

            <div className="field-group">
              <label className="field-label">
                <Shield className="field-icon" />
                Account Type
              </label>
              <div className="field-value">
                <span className={`role-badge ${user.role}`}>
                  {user.role === "organizer" ? "Trip Organizer" : "Passenger"}
                </span>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">
                <Calendar className="field-icon" />
                Member Since
              </label>
              <div className="field-value">
                {new Date(user.createdAt || Date.now()).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
