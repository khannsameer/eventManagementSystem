// frontend/src/pages/Signup.jsx
import React, { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.post("/auth/signup", { name, email, password, role });
      alert("Registered. Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>
            <input
              type="radio"
              name="role"
              checked={role === "user"}
              onChange={() => setRole("user")}
            />{" "}
            User
          </label>
          <label>
            <input
              type="radio"
              name="role"
              checked={role === "vendor"}
              onChange={() => setRole("vendor")}
            />{" "}
            Vendor
          </label>
          <label>
            <input
              type="radio"
              name="role"
              checked={role === "admin"}
              onChange={() => setRole("admin")}
            />{" "}
            Admin
          </label>
        </div>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
