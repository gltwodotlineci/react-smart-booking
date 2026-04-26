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



function PrkPlcDetails({id, start, end }) {
  const navigate = useNavigate();

  const [place, setPlace] = useState(null);
  const [reservations, setReservations] = useState();
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showReserveModal, setShowReserveModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("F"); // "F" for Future, "P" for Passed
  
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

    <div className="form-section">
    <button className="btn-back" onClick={() => navigate(-1)}>
      ← Back
    </button>
      <p className="form-title">
        The parking <strong>{place.name}</strong> is{" "}
        <span className={place.is_available ? "status-available" : "status-unavailable"}>
          {place.is_available ? "available" : "not available"}
        </span>
      </p>

      <div className="form-row">

      </div>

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
          Reservation for {place.actual_res.name_res}
        </p>

        <p>
          <div className="form-row">
            <label><strong>From:{" "}</strong> {formatDateTime(place.actual_res.start_date)}</label>
          </div>

          <div className="form-row">
            <label><strong>To:{" "}</strong>    {formatDateTime(place.actual_res.end_date)}</label>

          </div>
        </p>

        <div className="form-row">
          <span>Car Brand: {place.actual_res.car_brand}</span>
        </div>

        <div className="form-row">
          <span>Car Color: {place.actual_res.car_color}</span>
        </div>

        <div className="form-row">
          <span>Plate Number: {place.actual_res.car_plate}</span>
        </div>

        <div className="form-row">
          <span>Days reserved: {place.actual_res.total_days +1}</span>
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
            Payment Status:{" "}
            <span className={place.actual_res.payed ? "status-green" : "status-red"}>
              {place.actual_res.payed ? "Paid" : "Not Paid"}
            </span>
          </span>
        </div>

        <div className="modal-buttons" style={{ marginTop: "20px", marginBottom: "20px" }}>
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

    <div className="filter-buttons">
      <button
        className={filterStatus === "F" ? "active-btn" : ""}
        style={{ border: "3px solid rgb(32, 134, 198)", textAlign: "center" }}
        onClick={() => setFilterStatus("F")}
      >
        Future Reservations
      </button>

      <button
        className={filterStatus === "P" ? "active-btn" : ""}
        style={{ border: "3px  solid rgb(32, 134, 198)", textAlign: "center" }}
        onClick={() => setFilterStatus("P")}
      >
        Passed Reservations
      </button>
    </div>

    {filteredReservations.length === 0 ? (
      <p>No reservations found.</p>
    ) : (
      filteredReservations.map((reservation, index) => (
        <div key={index} className="reservation-card">

          <p className="reservation-title">
            {reservation.name_res}
          </p>

          <div className="form-row">
            <span>Start: {reservation.start_date}</span>
          </div>

          <div className="form-row">
            <span>End: {reservation.end_date}</span>
          </div>

          <div className="form-row">
            <span>Car Brand: {reservation.car_brand}</span>
          </div>

          <div className="form-row">
            <span>Car Color: {reservation.car_color}</span>
          </div>

          <div className="form-row">
            <span>Plate: {reservation.car_plate}</span>
          </div>

          <div className="form-row">
            <span>Days: {reservation.total_days+1}</span>
          </div>

        </div>
      ))
    )}

  </div>
);
}

export default PrkPlcDetails;
