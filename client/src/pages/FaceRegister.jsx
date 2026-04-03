import React, { useRef, useEffect } from "react";
import * as faceapi from "face-api.js";

const FaceRegister = () => {

  // 🎥 Reference for video (camera stream)
  const videoRef = useRef();

  // 🎨 Reference for canvas (drawing overlay)
  const canvasRef = useRef();


  // =====================================================
  // 📌 Start Webcam Function
  // =====================================================
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        // Attach stream to video element
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Camera error:", err));
  };


  // =====================================================
  // 📌 Load AI Models + Start Camera
  // =====================================================
  useEffect(() => {

    const loadModels = async () => {
      try {
        console.log("⏳ Loading models...");

        // Face detection model
        await faceapi.nets.tinyFaceDetector.loadFromUri(
          "/models/tiny_face_detector"
        );
        console.log("✅ Tiny detector loaded");

        // Face landmark model
        await faceapi.nets.faceLandmark68Net.loadFromUri(
          "/models/face_landmark_68"
        );
        console.log("✅ Landmark model loaded");

        // Face recognition model
        await faceapi.nets.faceRecognitionNet.loadFromUri(
          "/models/face_recognition"
        );
        console.log("✅ Recognition model loaded");

        console.log("🚀 All models loaded");

        // Start camera after models ready
        startVideo();

      } catch (error) {
        console.error("❌ Model load error:", error);
      }
    };

    loadModels();

  }, []);


  // =====================================================
  // 📌 Real-time Face Detection Loop
  // =====================================================
  const handleVideoOnPlay = () => {

    setInterval(async () => {

      if (!videoRef.current) return;

      // Detect face + landmarks + descriptor
      const detections = await faceapi
        .detectAllFaces(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceLandmarks()
        .withFaceDescriptors();

      const canvas = canvasRef.current;

      // Match canvas size with video
      const displaySize = {
        width: videoRef.current.width,
        height: videoRef.current.height,
      };

      faceapi.matchDimensions(canvas, displaySize);

      const resizedDetections = faceapi.resizeResults(
        detections,
        displaySize
      );

      // Clear previous drawings
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw face box
      faceapi.draw.drawDetections(canvas, resizedDetections);

      // Draw landmarks dots
      faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);

    }, 100);
  };


  // =====================================================
  // 📌 Capture Face Descriptor
  // =====================================================
     const captureFace = async () => {

  // ✅ Get logged-in student
  const student = JSON.parse(localStorage.getItem("student"));

  // ⚠️ Safety check
  if (!student) {
    alert("Please login first");
    return;
  }

  const detection = await faceapi
    .detectSingleFace(
      videoRef.current,
      new faceapi.TinyFaceDetectorOptions()
    )
    .withFaceLandmarks()
    .withFaceDescriptor();

  if (!detection) {
    alert("No face detected");
    return;
  }

  // Convert descriptor → normal array
  const descriptorArray = Array.from(detection.descriptor);

  console.log("Descriptor Array:", descriptorArray);

  // ✅ Send to backend with REAL studentId
  await fetch("http://localhost:5000/api/students/register-face", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      studentId: student.id,   // 🔥 FIXED HERE
      faceDescriptor: descriptorArray,
    }),
  });

  alert("Face Registered Successfully ✅");
};



  // =====================================================
  // 📌 UI Layout
  // =====================================================
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      
      <h2>Face Registration</h2>

      {/* Video + Canvas Container */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
        }}
      >

        {/* 🎥 Camera Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          width="400"
          height="300"
          onPlay={handleVideoOnPlay}
          style={{
            border: "2px solid black",
            borderRadius: "10px",
          }}
        />

        {/* 🎨 Canvas Overlay */}
        <canvas
          ref={canvasRef}
          width="400"
          height="300"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />

      </div>

      {/* 📸 Capture Button */}
      <br />

      <button
        onClick={captureFace}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Capture Face
      </button>

    </div>
  );
};

export default FaceRegister;
