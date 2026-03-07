import React from "react";
import { useNavigate } from "react-router-dom";
import "./ParkingPlaces.css";

function ParkingPlaces({ places = [], startDate, endDate }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Parking Places</h2>

      {places.length === 0 ? (
        <p>Please choose the parking dates</p>
      ) : (
        <div className="places-grid">
          {places.map((place, index) => (
            <div
              key={index}
              className="place-card"
              onClick={() => {
                if (!startDate || !endDate) return; // prevent navigation if dates not set
                navigate(
                  `/places/${place.pk}?start=${startDate}&end=${endDate}`
                );
              }}
            >
              <div className="place-name">{place.name}</div>
              <div
                className={`place-status ${
                  place.is_available ? "free" : "occupied"
                }`}
              >
                {place.is_available ? "Free" : "Occupied"}
                {place.actual_res && (
                  <>
                    <p>{place.actual_res.name_res}</p>
                    <p>{place.actual_res.car_brand}</p>
                    <p>{place.actual_res.car_color}</p>
                    <p>{place.actual_res.payed}</p>
                  </>
                )}

              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ParkingPlaces;
