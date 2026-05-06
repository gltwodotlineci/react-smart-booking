import { useEffect, useState } from "react";
import {
  fetchParkingPlaceDetails,
  fetchParkingReservations,
  formatDateTime,
} from "../services/parkingService";
import { deleteReservation } from "../services/crudResServ";
import "./PrkPlcDetails.css";
import UpdateModal from "./UpdateReservModal";
import DeleteReservModal from "./DeleteReservModal";
import CreateParkingModal from "./CreateParkReserv";
import { useNavigate } from "react-router-dom";

function PrkPlcDetails({ id, start, end }) {
  const navigate = useNavigate();

  const [place, setPlace] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingReservation, setEditingReservation] = useState(null);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("F");
  const [deletingReservation, setDeletingReservation] = useState(null);
  const confirmCreate = (newReservation) => {
    setPlace((prev) => ({
      ...prev,
      actual_res: newReservation,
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

const confirmDelete = async (reservation) => {
  try {
    await deleteReservation(place.pk, reservation.id);

    setPlace((prev) => ({
      ...prev,
      actual_res:
        prev.actual_res?.id === reservation.id
          ? null
          : prev.actual_res,
    }));

    setReservations((prev) =>
      prev.filter((r) => r.id !== reservation.id)
    );

    setShowDeleteModal(false);
    setDeletingReservation(null);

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

        reservationsData.forEach((r) =>
          console.log("Reservation period_status:", r.period_status)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadDetails();
  }, [id, start, end]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!place) return <p>No data available.</p>;

  const filteredReservations = (reservations ?? []).filter(
    (reservation) => reservation.period_status === filterStatus
  );

  return (
    <div className="page-container">

      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="form-section">

        <p className="form-title">
          The parking <strong>{place.name}</strong> is{" "}
          <span className={place.is_available ? "status-available" : "status-unavailable"}>
            {place.is_available ? "available" : "not available"}
          </span>
        </p>

        {place.is_available && (
          <div className="form-row">
            <button
              className="btn-reserve"
              onClick={() => setShowReserveModal(true)}
            >
              Reserve Parking
            </button>
          </div>
        )}

      </div>

      {place.actual_res && (
      <div className="form-section">

        <p className="form-title">
          Reservation for{" "}
          <strong>{place.actual_res.name_res}</strong>
        </p>

        <div className="form-row">
          <label>
            <strong>From: </strong>
            {formatDateTime(place.actual_res.start_date)}
          </label>
        </div>

        <div className="form-row">
          <label>
            <strong>To: </strong>
            {formatDateTime(place.actual_res.end_date)}
          </label>
        </div>

        <div className="form-row">
          <span>
            Checked In:{" "}
            <span className={place.actual_res.checked_in ? "status-green" : "status-red"}>
              {place.actual_res.checked_in ? "Yes" : "No"}
            </span>
          </span>
        </div>
        <div className="form-row">
          <span>
            Payed:{" "}
            <span className={place.actual_res.payed ? "status-green" : "status-red"}>
              {place.actual_res.payed ? "Yes" : "No"}
            </span>
          </span>
        </div>
        <div className="form-row">
          <span>
            Checked Out:{" "}
            <span className={place.actual_res.checked_out ? "status-green" : "status-red"}>
              {place.actual_res.checked_out ? "Yes" : "No"}
            </span>
          </span>
        </div>


          <div className="modal-buttons" style={{ marginTop: "20px", marginBottom: "20px" }}>
            <button
              className="btn-update"
              onClick={() => {
                setEditingReservation(place.actual_res);
              }}
            >
              Update
            </button>

<button
  className="btn-delete"
  onClick={() => setDeletingReservation(place.actual_res)}
>
  Delete
</button>
          </div>

        </div>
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

      {editingReservation ? (
        <UpdateModal
          place={place}
          reservation={editingReservation}
          onClose={() => setEditingReservation(null)}
          onConfirm={(data) => {
            confirmUpdate(data);
            setEditingReservation(null);
          }}
        />
      ) : null}

      {deletingReservation && (
        <DeleteReservModal
          pk={deletingReservation.id}
          onClose={() => setDeletingReservation(null)}
          onConfirm={() => confirmDelete(deletingReservation)}
        />
      )}

      <hr />

      <h3>
        Reservations for parking spot <strong>{place.name}</strong>
      </h3>

      <div className="filter-buttons">
        <button
          className={filterStatus === "F" ? "active-btn" : ""}
          onClick={() => setFilterStatus("F")}
        >
          Future Reservations
        </button>

        <button
          className={filterStatus === "P" ? "active-btn" : ""}
          onClick={() => setFilterStatus("P")}
        >
          Passed Reservations
        </button>
      </div>

      {filteredReservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        filteredReservations.map((reservation) => (
        <div className="reservation-card" key={reservation.id}>

          <h2 className="reservation-title">
            {reservation.name_res}
          </h2>

          <div className="reservation-body">

            <div className="reservation-dates">
              <span>Start: {formatDateTime(reservation.start_date)}</span>
              <span>End: {formatDateTime(reservation.end_date)}</span>
            </div>

            <div className="reservation-actions">
              <button
                className="btn-update"
                onClick={() => setEditingReservation(reservation)}
              >
                Update
              </button>

              <button
                className="btn-delete"
                onClick={() => setDeletingReservation(reservation)}
              >
                Delete
              </button>
            </div>

          </div>

        </div>
        ))
      )}

    </div>
  );
}

export default PrkPlcDetails;
