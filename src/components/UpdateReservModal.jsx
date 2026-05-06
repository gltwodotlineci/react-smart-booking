import { useState, useEffect } from "react";
import { updateReservation } from "../services/crudResServ";
import "./CheckedInParkings.css";

// Format for input display
const formatForInputDateTime = (dateValue) => {
  if (!dateValue) return "";

  // Just cut the string, DO NOT use Date()
  return dateValue.slice(0, 16);
};

// Add hours safely
const addHoursToDate = (dateValue, hoursToAdd) => {
  const date = new Date(dateValue);

  if (isNaN(date.getTime())) return dateValue;

  date.setHours(date.getHours() + hoursToAdd);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

function UpdateModal({ place, reservation, onClose, onConfirm }) {

  const [errorMessage, setErrorMessage] = useState("");
  const [startDate, setStartDate] = useState(reservation.start_date);
  const [endDate, setEndDate] = useState(reservation.end_date);

  const [checkedIn, setCheckedIn] = useState(reservation.checked_in);
  const [payed, setPayed] = useState(reservation.payed);

  const [carBrand, setCarBrand] = useState(reservation.car_brand || "");
  const [carColor, setCarColor] = useState(reservation.car_color || "");
  const [carPlate, setCarPlate] = useState(reservation.car_plate || "");

  const [additionalHours, setAdditionalHours] = useState(0);
  const [checkedOut, setCheckedOut] = useState(reservation.checked_out);

  useEffect(() => {
    if (reservation) {
      setStartDate(reservation.start_date);
      setEndDate(reservation.end_date);
      setCheckedIn(reservation.checked_in);
      setPayed(reservation.payed);
      setCarBrand(reservation.car_brand || "");
      setCarColor(reservation.car_color || "");
      setCarPlate(reservation.car_plate || "");
      setCheckedOut(reservation.checked_out);
    }
  }, [reservation]);

  const handleConfirmUpdate = async () => {
    try {
      setErrorMessage("");

      if (!startDate || !endDate) {
        setErrorMessage("Start and End date are required");
        return;
      }

      // Apply additional hours
      const finalEndDate =
        additionalHours > 0
          ? addHoursToDate(endDate, additionalHours)
          : endDate;

      // Validate logic AFTER applying hours
      if (new Date(finalEndDate) <= new Date(startDate)) {
        setErrorMessage("End date must be after start date");
        return;
      }

      const data = {
        car_brand: carBrand,
        start_date: startDate,
        end_date: finalEndDate,
        car_color: carColor,
        car_plate: carPlate,
        checked_in: checkedIn,
        payed: payed,
        checked_out: checkedOut,
      };

      await updateReservation(place.pk, reservation.id, data);

      onConfirm(data);
      onClose();

    } catch (error) {
      setErrorMessage(
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        error.message ||
        "An unexpected error occurred"
      );
    }
  };

  // Optional: live preview of final end date
  const previewEndDate = addHoursToDate(endDate, additionalHours);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Update Reservation</h3>

        <div className="form-section">
          <p className="form-title">
            <strong>Parking:</strong> {place.name}
          </p>

          <div className="form-row">
            <label><strong>From:</strong></label>
            <input
              type="datetime-local"
              value={formatForInputDateTime(startDate)}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label><strong>To:</strong></label>
            <input
              type="datetime-local"
              value={formatForInputDateTime(endDate)}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          {additionalHours > 0 && (
            <p style={{ fontSize: "14px", color: "#555" }}>
              New end time: <strong>{formatForInputDateTime(previewEndDate)}</strong>
            </p>
          )}

          <div className="form-row">
            <label>Car Brand</label>
            <input
              type="text"
              value={carBrand}
              onChange={(e) => setCarBrand(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>Car Color</label>
            <input
              type="text"
              value={carColor}
              onChange={(e) => setCarColor(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>Plate Number</label>
            <input
              type="text"
              value={carPlate}
              onChange={(e) => setCarPlate(e.target.value)}
            />
          </div>

          <div className="form-row checkbox-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={checkedIn}
                onChange={(e) => setCheckedIn(e.target.checked)}
              />
              Checked In
            </label>
          </div>

          <div className="form-row checkbox-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={payed}
                onChange={(e) => setPayed(e.target.checked)}
              />
              Paid
            </label>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <label><strong>Additional hours:</strong></label>

            <button
              type="button"
              onClick={() => setAdditionalHours(Math.max(0, additionalHours - 1))}
            >
              -
            </button>

            <span>{additionalHours}</span>

            <button
              type="button"
              onClick={() => setAdditionalHours(Math.min(5, additionalHours + 1))}
            >
              +
            </button>
          </div>

          <div className="form-row checkbox-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={checkedOut}
                onChange={(e) => setCheckedOut(e.target.checked)}
              />
              Checked Out
            </label>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="modal-buttons">
          <button className="btn-confirm" onClick={handleConfirmUpdate}>
            Confirm Update
          </button>
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

        {/* ERROR */}
        {errorMessage && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default UpdateModal;
