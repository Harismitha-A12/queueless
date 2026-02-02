import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";

import PatientLogin from "./pages/patient/login";
import PatientDashboard from "./pages/patient/dashboard";


import BookToken from "./pages/BookToken";
import TrackToken from "./pages/TrackToken";

import AdminLogin from "./pages/admin/login";
import AdminDashboard from "./pages/admin/dashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Patient */}
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />

        {/* Token */}
        <Route path="/book" element={<BookToken />} />
        <Route path="/track" element={<TrackToken />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
