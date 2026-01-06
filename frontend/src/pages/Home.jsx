import React from "react";
import { useAuth } from "../authContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">
          Secure Auth System 🔐
        </h1>

        <p className="home-subtitle">
          A modern authentication module built with React, JWT, Node.js,
          Express, and MongoDB.
        </p>

        {user ? (
          <div className="status success">
            <h3>Welcome back 👋</h3>
            <p>
              You are logged in as <strong>{user.email}</strong>
            </p>
          </div>
        ) : (
          <div className="status info">
            <h3>Not Logged In</h3>
            <p>Please register or log in to access protected features.</p>
          </div>
        )}
      </div>
    </div>
  );
}
