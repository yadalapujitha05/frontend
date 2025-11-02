import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import FeedingSchedule from "./pages/FeedingSchedule";
import UploadWaterReport from "./pages/UploadWaterReport";
import UploadPondImage from "./pages/UploadPondImage";
import VoiceQuery from "./pages/VoiceQuery";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        
        <h2>Aqua Assist Dashboard</h2>

        <Link to="/feed"><button>📅 Feeding Schedule</button></Link><br /><br />
        <Link to="/water"><button>📄 Upload Water Report</button></Link><br /><br />
        <Link to="/image"><button>📷 Upload Pond Image</button></Link><br /><br />
        <Link to="/voice"><button>🎤 Voice Query</button></Link><br /><br />

        <Routes>
          <Route path="/feed" element={<FeedingSchedule />} />
          <Route path="/water" element={<UploadWaterReport />} />
          <Route path="/image" element={<UploadPondImage />} />
          <Route path="/voice" element={<VoiceQuery />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
