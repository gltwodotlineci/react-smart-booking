import { useState, useEffect } from "react";
import { fetchParkingPlaces, fetchParkingReservations } from "../services/parkingService";
import "./CheckedInParkings.css";

function CheckedInParkings() {
  const [parkings, setParkings] = useState([]);
  const [reservationsMap, setReservationsMap] = useState({});

  useEffect(() => {
    async function loadData() {
      try {
        const parkingData = await fetchParkingPlaces();
        setParkings(parkingData);

        // Fetch reservations for each parking
        const results = await Promise.all(
          parkingData.map(async (p) => {
            const reservations = await fetchParkingReservations(p.pk);

            const activeReservation = reservations.find(
              (r) => r.checked_in === true && r.checked_out === false
            );

            return {
              parkingId: p.pk,
              reservation: activeReservation || null,
            };
          })
        );

        // Convert array → object map
        const map = {};
        results.forEach((item) => {
          map[item.parkingId] = item.reservation;
        });

        setReservationsMap(map);

      } catch (error) {
        console.error(error);
      }
    }

    loadData();
  }, []);

  return (
    <div className="checked-in-parkings">
      <h3>Checked In Parkings are</h3>

        <div className="parking-grid">
        {parkings
            .filter((p) => reservationsMap[p.pk]) // keep only occupied
            .map((p) => {
            const reservation = reservationsMap[p.pk];

            return (
                <div key={p.pk} className="parking-card">
                <h4>Parking Spot: {p.name}</h4>

                <div className="reservation-info">
                    <p><strong>Name:</strong> {reservation.name}</p>
                    <p><strong>End date:</strong> {reservation.end_date}</p>
                    <p><strong>Paid:</strong> {reservation.paid ? "Yes" : "No"}</p>
                    <p><strong>Checked out:</strong> {reservation.checked_out ? "Yes" : "No"}</p>
                </div>
                </div>
            );
            })}
        </div>
    </div>
  );
}

export default CheckedInParkings;
