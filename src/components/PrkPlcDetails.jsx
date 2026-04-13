import { useEffect, useState } from "react";
import {
  fetchParkingPlaceDetails,
  fetchParkingReservations
} from "../services/parkingService";
import { deleteReservation } from "../services/crudResServ";
import "./PrkPlcDetails.css";
import UpdateModal from "./UpdateReservModal";
import DeleteReservModal from "./DeleteReservModal";
import CreateParkingModal from "./CreateParkReserv";

function PrkPlcDetails({ id, start, end }) {
  const [place, setPlace] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showReserveModal, setShowReserveModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("F"); // "F" for Future, "P" for Passed
  
  const confirmCreate = (newReservation) => {
    setPlace((prev) => ({
      ...prev,
      actual_res: newReservation, // or push into array if multiple
    }));
  };

  const confirmUpdate = (updatedData) => {
    setPlace((prev) => ({
      ...prev,
      actual_res: {
        ...prev.actual_res,
        ...updatedData,
      },
    }));
  };

  const confirmDelete = async () => {
    try {
      await deleteReservation(place.pk, place.actual_res.id);
      setPlace(prev => ({
        ...prev,
        actual_res: null,
      }));
      setShowDeleteModal(false);
      console.log("Reservation deleted");
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);

        const data = await fetchParkingPlaceDetails(id, start, end);
        setPlace(data);

        const reservationsData = await fetchParkingReservations(id);
        setReservations(reservationsData);

        console.log("Fetched reservations:", reservationsData);
        reservationsData.forEach(r =>
          console.log("Reservation period_status:", r.period_status)
        );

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

  // Filter reservations based on current filterStatus
  const filteredReservations = reservations.filter(
    (reservation) => reservation.period_status === filterStatus
  );

  return (
    <div className="page-container">

      {place.is_available ? (
        <p>
          The parking <strong>{place.name}</strong> is{" "}
          <span style={{ color: "green", fontWeight: "bold" }}>
            available
          </span>{" "}
          <br />
          from <strong>
            {new Date(start).toLocaleDateString("fr-FR").replaceAll("/", "-")} 
            </strong>{"  "}
            to <strong>
            {new Date(end).toLocaleDateString("fr-FR").replaceAll("/", "-")}
            </strong>.
            <div>
              <button
                className="btn-reserve"
                onClick={() => setShowReserveModal(true)}
              >
                Reserve Parking
              </button> 
            </div>
        </p>
        
      ) : (
        <p>
          The parking <strong>{place.name}</strong> is{" "}
          <span style={{ color: "red", fontWeight: "bold" }}>
            not available
          </span>{" "}
          from <strong>
                {new Date(start).toLocaleDateString("fr-FR").replaceAll("/", "-")}
              </strong>{" "}
          to <strong>
              {new Date(end).toLocaleDateString("fr-FR").replaceAll("/", "-")}
            </strong>.
        
        </p>
        
      )}

      {place.actual_res && (
        <>
          <p>It is reserved for {place.actual_res.name_res}</p>
          <p>
            Car Brand: {place.actual_res.car_brand}. Car Color:{" "}
            {place.actual_res.car_color}
          </p>
          <p>Plate Number: {place.actual_res.car_plate}</p>
          <p>Day reserved: {place.actual_res.total_days}</p>
          <p>
            Checked In: {place.actual_res.checked_in ? "Yes" : "No"}
          </p>
          <p>
            Payment Status:{" "}
            {place.actual_res.payed ? "Paid" : "Not Paid"}
          </p>

          <div className="reservation-buttons">
            <button
              className="btn-update"
              onClick={() => setShowEditModal(true)}
            >
              Update
            </button>

            <button
              className="btn-delete"
              onClick={() => setShowDeleteModal(true)}
            >
              Delete
            </button>
          </div>
        </>
      )}

      {showReserveModal && (
        <CreateParkingModal
          place={place}
          start={start}
          end={end}
          onClose={() => setShowReserveModal(false)}
          onConfirm={confirmCreate}
        />
      )}


      {showEditModal && (
        <UpdateModal
          place={place}
          onClose={() => setShowEditModal(false)}
          onConfirm={confirmUpdate}
        />
      )}

      {showDeleteModal && (
        <DeleteReservModal
          pk={place.actual_res.id}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
        />
      )}

      <hr />

      <h3>
        Reservations for parking spot <strong>{place.name}</strong>
      </h3>

      {/* Buttons to toggle between Future and Passed */}
      <div style={{ marginBottom: "10px" }}>
        <button
          className={filterStatus === "F" ? "active-btn" : ""}
          onClick={() => setFilterStatus("F")}
        >
          Future Reservations
        </button>
        <button
          className={filterStatus === "P" ? "active-btn" : ""}
          onClick={() => setFilterStatus("P")}
          style={{ marginLeft: "10px" }}
        >
          Passed Reservations
        </button>
      </div>

      {filteredReservations.length === 0 ? (
  <p>No reservations found.</p>
    ) : (
      filteredReservations.map((reservation, index) => (
        <div key={index} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>Reservation Name: {reservation.name_res}</p>
          <p style={{ fontSize: "20px" }}>Start Date: {reservation.start_date}</p>
          <p style={{ fontSize: "20px" }}>End Date: {reservation.end_date}</p>
          <p style={{ fontSize: "20px" }}>Car Brand: {reservation.car_brand}</p>
          <p style={{ fontSize: "20px" }}>Car Color: {reservation.car_color}</p>
          <p style={{ fontSize: "20px" }}>Plate Number: {reservation.car_plate}</p>
          <p style={{ fontSize: "20px" }}>Day reserved: {reservation.total_days}</p>
          <hr />
        </div>
      ))
    )}

    </div>
  );
}

export default PrkPlcDetails;
