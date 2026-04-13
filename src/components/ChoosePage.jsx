import React from "react";
import { useNavigate } from "react-router-dom";
import "./ChoosePage.css";

export default function ChoosePage() {
  const navigate = useNavigate();

  return (
    <div className="choose-page">
      <div className="choose-container">
        <a
          href="#"
          className="btn-big btn-hotel"
          onClick={(e) => {
            e.preventDefault();
            alert("Hotel Booking not implemented yet!");
          }}
        >
          Hotel Booking
        </a>

        <a
          href="#"
          className="btn-big btn-parking"
          onClick={(e) => {
            e.preventDefault();
            navigate("/calendar");
          }}
        >
          Parking Page
        </a>
      </div>
    </div>
  );
}