import React, { useState } from "react";

function UploadWaterReport() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    alert("Water report uploaded!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload Water Report</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} /><br /><br />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default UploadWaterReport;
