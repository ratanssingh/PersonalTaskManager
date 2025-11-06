// src/components/ProtectedRoute.jsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    // redirect to login with state for post-login redirect
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
