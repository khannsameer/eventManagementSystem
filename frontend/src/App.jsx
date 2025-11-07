// frontend/src/App.jsx
import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import AdminDashboard from "./components/pages/Dashboard";
import MembershipForm from "./components/pages/MembershipForm";
import { AuthContext } from "./context/AuthContext";

function PrivateRoute({ children, roles }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <div>Forbidden</div>;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin"
          element={
            <PrivateRoute roles={["admin"]}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/membership/add"
          element={
            <PrivateRoute roles={["admin"]}>
              <MembershipForm mode="add" />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/membership/update"
          element={
            <PrivateRoute roles={["admin"]}>
              <MembershipForm mode="update" />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
