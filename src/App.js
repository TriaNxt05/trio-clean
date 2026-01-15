import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import StudyDetails from "./StudyDetails";
import VisitDetails from "./VisitDetails";
import SubjectProfile from "./SubjectProfile";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Study */}
        <Route path="/study/:code" element={<StudyDetails />} />

        {/* ✅ VISIT DETAILS (THIS WAS WRONG EARLIER) */}
       <Route path="/visit" element={<VisitDetails />} />
	   <Route path="/subject/:id" element={<SubjectProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
