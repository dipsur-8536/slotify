import React from "react";
import "./Auth.css";

export default function Signup() {
  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>Create Account</h2>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Sign Up</button>
        <p>
          Already have an account?{" "}
          <span onClick={() => (window.location.href = "/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}