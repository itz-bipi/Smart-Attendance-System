import React, { useState } from "react";

const GenerateQR = () => {
  const [classroomId, setClassroomId] = useState("");
  const [qrImage, setQrImage] = useState("");

  const handleGenerate = async () => {
    const res = await fetch("http://localhost:5000/api/qr/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ classroomId }),
    });

    const data = await res.json();

    setQrImage(data.qrImage);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Generate QR</h2>

      <input
        placeholder="Enter Classroom ID"
        value={classroomId}
        onChange={(e) => setClassroomId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleGenerate}>
        Generate QR
      </button>

      <br /><br />

      {qrImage && (
        <img src={qrImage} alt="QR Code" />
      )}
    </div>
  );
};

export default GenerateQR;