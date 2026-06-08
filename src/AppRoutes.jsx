import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/common/Layout/Layout";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
// Lazy load pages for better performance
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Monitoring = React.lazy(() => import("./pages/Monitoring"));
const Incidents = React.lazy(() => import("./pages/Incidents"));
const Analytics = React.lazy(() => import("./pages/Analytics"));
const Notifications = React.lazy(() => import("./pages/Notifications"));
const Settings = React.lazy(() => import("./pages/Settings"));

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/"
        element={
          // <ProtectedRoute>
          <Layout>
            <Dashboard />
          </Layout>
          //  </ProtectedRoute>
        }
      />
      <Route
        path="/monitoring/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Monitoring />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/incidents/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Incidents />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Layout>
              <Analytics />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <Layout>
              <Notifications />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Settings />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
      
    </Routes>
  );
};
