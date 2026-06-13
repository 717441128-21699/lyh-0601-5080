import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Profile from "@/pages/Profile";
import Practice from "@/pages/Practice";
import Booking from "@/pages/Booking";
import TeacherStudio from "@/pages/TeacherStudio";
import History from "@/pages/History";
import Membership from "@/pages/Membership";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/teacher" element={<TeacherStudio />} />
          <Route path="/history" element={<History />} />
          <Route path="/membership" element={<Membership />} />
        </Route>
      </Routes>
    </Router>
  );
}
