import { useState } from "react";
import { updateReservation } from "../services/crudResServ";
import "./CheckedInParkings.css";

const formatForInputDateTime = (dateValue) => {
  const date = new Date(dateValue);

  if (isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

function UpdateModal({ place, onClose, onConfirm }) {
  const formatForInput = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };


  const [startDate, setStartDate] = useState(place.actual_res.start_date);
  const [endDate, setEndDate] = useState(place.actual_res.end_date);
  const [checkedIn, setCheckedIn] = useState(place.actual_res.checked_in);
  const [payed, setPayed] = useState(place.actual_res.payed);
  const [carBrand, setCarBrand] = useState(place.actual_res.car_brand || "");
  const [carColor, setCarColor] = useState(place.actual_res.car_color || "");  
  const [carPlate, setCarPlate] = useState(place.actual_res.car_plate || "");
  const [additionalHours, setAdditionalHours] = useState(0);
  const [checkedOut, setCheckedOut] = useState(place.actual_res.checked_out);
  const handleConfirmUpdate = async () => {
    try {
      if (!startDate || !endDate) {
        alert("Start and End date are required");
        return;
      }
      

      const data = {
        car_brand: carBrand,
        start_date: startDate,
        end_date: endDate,
        car_color: carColor,
        car_plate: carPlate,
        checked_in: checkedIn,
        payed: payed,
        checked_out: checkedOut,
      };

      await updateReservation(place.pk, place.actual_res.id, data);

      onConfirm(data);
      onClose();
    } catch (error) {
      console.error("Update failed:__ ", error);
    }
  };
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
              value={formatForInputDateTime(place.actual_res.start_date)}
              onChange={(e) => setStartDate(e.target.value)}
            />
            </div>

            <div className="form-row">
              <label><strong>To:</strong></label>
            <input
              type="datetime-local"
              value={formatForInputDateTime(place.actual_res.end_date)}
              onChange={(e) => setEndDate(e.target.value)}
            />
            </div>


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

          <div
            className="form-row checkbox-row"
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "left",
              alignSelf: "flex-start"
            }}
          >
            <label style={{ display: "flex", alignItems: "left",
              alignSelf: "flex-start", gap: "8px" }}>
              <input
                type="checkbox"
                checked={checkedIn}
                onChange={(e) => setCheckedIn(e.target.checked)}
              />
              Checked In
            </label>
          </div>

          <div
            className="form-row checkbox-row"
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "left",
              alignSelf: "flex-start"
            }}
          >
            <label style={{ display: "flex", alignItems: "left",
              alignSelf: "flex-start", gap: "8px" }}>
              <input
                type="checkbox"
                checked={payed}
                onChange={(e) => setPayed(e.target.checked)}
              />
              Paid
            </label>
          </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <label style={{ margin: 0 }}>
          <strong>Additional hours:</strong>
        </label>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              onClick={() => setAdditionalHours(Math.max(0, additionalHours - 1))}
              style={{
                fontSize: "20px",
                padding: "4px 10px",
                cursor: "pointer",
              }}
            >
            -
          </button>

          <span style={{ fontSize: "20px", minWidth: "20px", textAlign: "center" }}>
            {additionalHours}
          </span>

          <button
            type="button"
            onClick={() => setAdditionalHours(Math.min(5, additionalHours + 1))}
            style={{
              fontSize: "20px",
              padding: "4px 10px",
              cursor: "pointer",
            }}
          >
            +
          </button>
        </div>
      </div>
          <div
            className="form-row checkbox-row"
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "left",
              alignSelf: "flex-start"
            }}
          >
            <label style={{ display: "flex", alignItems: "left",
              alignSelf: "flex-start", gap: "8px" }}>
              <input
            type="checkbox"
            checked={checkedOut}
            onChange={(e) => setCheckedOut(e.target.checked)}
          />
          Checked Out
        </label>
      </div>

    </div>

          <div className="modal-buttons">
            <button className="btn-confirm" onClick={handleConfirmUpdate}>
              Confirm Update
            </button>
            <button className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    );
}

export default UpdateModal;
