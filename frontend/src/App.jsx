import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitComplaint />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/complaints/:id" element={<ComplaintDetails />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            <strong>Campus Facility Complaint Management System</strong>
          </p>
          <p>Name: Akshat Agarwal | Roll Number: 2500320100136</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
