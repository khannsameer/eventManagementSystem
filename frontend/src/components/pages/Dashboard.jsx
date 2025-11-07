// frontend/src/pages/AdminDashboard.jsx
import React from "react";
export default function AdminDashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>
      <ul>
        <li>
          <a href="/admin/membership/add">Add Membership</a>
        </li>
        <li>
          <a href="/admin/membership/update">Update Membership</a>
        </li>
      </ul>
    </div>
  );
}
