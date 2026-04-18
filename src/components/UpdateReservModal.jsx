import { useState } from "react";
import { updateReservation } from "../services/crudResServ";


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
        <div className="modal-box">

          <h3>Update Reservation</h3>

          <div className="form-section">

            <p className="form-title">
              <strong>Parking:</strong> {place.name}
            </p>
            <div className="form-row">
              <label><strong>From:</strong></label>
              <input
                type="date"
                value={formatForInput(startDate)}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label><strong>To:</strong></label>
              <input
                type="date"
                value={formatForInput(endDate)}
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

            <div className="form-row checkbox-row">
              <label>
                <input
                  type="checkbox"
                  checked={checkedIn}
                  onChange={(e) => setCheckedIn(e.target.checked)}
                />
                Checked In
              </label>
            </div>

            <div className="form-row checkbox-row">
              <label>
                <input
                  type="checkbox"
                  checked={payed}
                  onChange={(e) => setPayed(e.target.checked)}
                />
                Paid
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
