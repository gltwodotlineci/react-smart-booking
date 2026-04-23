import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ParkingPlaces.css";

function ParkingPlaces({ places = [], startDate, endDate }) {
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);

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
                if (!startDate || !endDate) return;
              navigate(`/places/${place.pk}?start=${startDate}&end=${endDate}`, {
                state: {
                  places,
                  startDate,
                  endDate,
                },
              });
              }}
            >
              <div className="place-name">
                Parking place: {place.name}
              </div>

              <div
                className={`place-status ${
                  place.is_available ? "free" : "occupied"
                }`}
              >
                {place.is_available ? "Free" : "Occupied"}

                {place.actual_res && (
                  <>
                    <p style={{ color: "black" }}>
                      {place.actual_res.name_res}
                    </p>
                        <p style={{ color: "black" }}>
                          Checked In:{" "}
                          <span
                            style={{
                              color: place.actual_res.checked_in
                                ? "green"
                                : "blue",
                            }}
                          >
                            {place.actual_res.checked_in
                              ? "Yes"
                              : "NO"}
                          </span>
                        </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDetails(!showDetails);
                    }}
                  >
                    {showDetails ? "<<": ">>"}
                  </button>

                    {showDetails && (
                      <>
                        <p style={{ color: "black" }}>
                          From: {new Date(place.actual_res.start_date).toLocaleDateString('fr-FR')}
                        </p>                      
                        <p style={{ color: "black" }}>
                          To: {new Date(place.actual_res.end_date).toLocaleDateString('fr-FR')}
                        </p> 
                        <p style={{ color: "black" }}>
                          Car Brand: {place.actual_res.car_brand}
                        </p>

                        <p style={{ color: "black" }}>
                          Car Color: {place.actual_res.car_color}
                        </p>

                        <p style={{ color: "black" }}>
                          Plate Number: {place.actual_res.car_plate}
                        </p>



                        <p style={{ color: "black" }}>
                          Payment Status:{" "}
                          <span
                            style={{
                              color: place.actual_res.payed ? "green" : "red",
                            }}
                          >
                            {place.actual_res.payed ? "Paid" : "Not Paid"}
                          </span>
                        </p>

                        <p style={{ color: "black" }}>
                          Total Days: {place.actual_res.total_days+1}
                        </p>
                      </>
                    )}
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
