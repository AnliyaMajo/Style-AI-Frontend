
import React from "react";
import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const navigate = useNavigate(); // ✅ INSIDE component

  return (
    <div style={pageStyle}>
      {/* Heading */}
      <h1 style={titleStyle}>Choose what you want</h1>

      {/* Options */}
      <div style={optionsContainer}>
        {/* Left */}
        <div
          style={cardStyle}
          onClick={() => navigate("/create-outfit")}
        >
          <h2 style={cardTitle}>Create Outfit</h2>
          <p style={cardText}>
            Let AI style the perfect outfit for you
          </p>
        </div>

        {/* Right */}
        <div
          style={cardStyle}
          onClick={() => navigate("/wardrobe")}
        >
          <h2 style={cardTitle}>My Wardrobe</h2>
          <p style={cardText}>
            View and manage your saved clothes
          </p>
        </div>
      </div>
    </div>
  );
}



const pageStyle = {
  minHeight: "100vh",
  background: "#eeeeee",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Arial, sans-serif",
};

const titleStyle = {
  fontSize: "42px",
  fontWeight: "600",
  color: "#111",
  marginBottom: "60px",
};

const optionsContainer = {
  display: "flex",
  gap: "40px",
};

const cardStyle = {
  background: "#f7f7f7",
  width: "460px",
  height: "180px",
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  border: "1px solid #ccc",
  transition: "all 0.25s ease",
};

const cardTitle = {
  fontSize: "22px",
  fontWeight: "600",
  color: "#000",
  marginBottom: "10px",
};

const cardText = {
  fontSize: "14px",
  color: "#555",
  textAlign: "center",
  padding: "0 20px",
};
