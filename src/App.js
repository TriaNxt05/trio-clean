import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import StudyDetails from "./StudyDetails";
import VisitDetails from "./VisitDetails";
import SubjectProfile from "./SubjectProfile";
import ProtectedRoute from "./ProtectedRoute";
import ForgotPassword from "./ForgotPassword";
function App() {
	
  return (
    <BrowserRouter>
      <Routes>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/study/:code"
          element={
            <ProtectedRoute>
              <StudyDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/visit"
          element={
            <ProtectedRoute>
              <VisitDetails />
            </ProtectedRoute>
          }
        />
		<Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/subject/:id"
          element={
            <ProtectedRoute>
              <SubjectProfile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;