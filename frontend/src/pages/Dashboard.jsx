import React, { useEffect, useState } from "react";
import { changePassword, updateProfile } from "../api";
import { useAuth } from "../authContext";

export default function Dashboard() {
  const { user, token, updateUser } = useAuth();

  const [profile, setProfile] = useState({ name: user?.name || "" });
  const [profileStatus, setProfileStatus] = useState("");
  const [error, setError] = useState("");

  const [pwdStatus, setPwdStatus] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: ""
  });

  useEffect(() => {
    setProfile({ name: user?.name || "" });
  }, [user]);

  const onProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileStatus("");
    setError("");

    try {
      const res = await updateProfile(token, { name: profile.name });
      updateUser(res.user);
      setProfileStatus("Profile updated successfully");
    } catch (err) {
      setError(err.message || "Failed to update profile");
    }
  };

  const onPasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdStatus("");
    setPwdError("");

    try {
      const res = await changePassword(token, passwords);
      setPwdStatus(res.message || "Password updated successfully");
      setPasswords({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setPwdError(err.message || "Failed to update password");
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-user">
          Logged in as <strong>{user?.email}</strong>
        </p>

        {error && <p className="error">{error}</p>}

        <section className="dashboard-section">
          <h2>Profile Information</h2>
          <form className="dashboard-form" onSubmit={onProfileSubmit}>
            <label>
              Name
              <input
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                minLength={2}
                required
              />
            </label>

            <button type="submit">Save Changes</button>

            {profileStatus && (
              <p className="success">{profileStatus}</p>
            )}
          </form>
        </section>

        <section className="dashboard-section">
          <h2>Security</h2>
          <form className="dashboard-form" onSubmit={onPasswordSubmit}>
            <label>
              Current Password
              <input
                type="password"
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    currentPassword: e.target.value
                  })
                }
                required
              />
            </label>

            <label>
              New Password
              <input
                type="password"
                value={passwords.newPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    newPassword: e.target.value
                  })
                }
                minLength={8}
                required
              />
            </label>

            <button type="submit">Update Password</button>

            {pwdStatus && <p className="success">{pwdStatus}</p>}
            {pwdError && <p className="error">{pwdError}</p>}
          </form>
        </section>
      </div>
    </div>
  );
}
