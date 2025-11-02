import React, { useState } from "react";

function UploadPondImage() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    alert("Pond image uploaded!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload Pond Image</h2>
      <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} /><br /><br />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default UploadPondImage;
