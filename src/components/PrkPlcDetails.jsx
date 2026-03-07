import { useEffect, useState } from "react";
import {
  fetchParkingPlaceDetails,
  fetchParkingReservations
} from "../services/parkingService";

function PrkPlcDetails({ id, start, end }) {
  const [place, setPlace] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);

        // fetch parking place details
        const data = await fetchParkingPlaceDetails(id, start, end);
        setPlace(data);

        // fetch reservations
        const reservationsData = await fetchParkingReservations(id);
        setReservations(reservationsData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadDetails();
    }
  }, [id, start, end]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!place) return <p>No data available.</p>;

  return (
    <div className="page-container">

      {place.is_available ? (
        <p>
          The parking <strong>{place.name}</strong> is{" "}
          <span style={{ color: "green", fontWeight: "bold" }}>
            available
          </span>{" "}
          from <strong>{start}</strong> to <strong>{end}</strong>.
        </p>
      ) : (
        <p>
          The parking <strong>{place.name}</strong> is{" "}
          <span style={{ color: "red", fontWeight: "bold" }}>
            not available
          </span>{" "}
          from <strong>{start}</strong> to <strong>{end}</strong>.
        </p>
      )}

      <hr />

      <h3>Reservations</h3>

      {reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        reservations.map((reservation, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            {Object.entries(reservation).map(([key, value]) => (
              <div key={key}>
                <strong>{key}:</strong> {value?.toString()}
              </div>
            ))}
            <hr />
          </div>
        ))
      )}

    </div>
  );
}

export default PrkPlcDetails;