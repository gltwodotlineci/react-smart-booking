import { useState } from "react";
import { updateReservation } from "../services/crudResServ";


function UpdateModal({ place, onClose, onConfirm }) {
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
      <div className="modal">
        <h3>Update Reservation</h3>
        <p>Parking spot reserved: {place.name}</p>
        <label>Car Brand:  </label>
        <input
          type="text"
          value={carBrand}
          onChange={(e) => setCarBrand(e.target.value)}
        /><br />
        <label>Car Color:  </label>
        <input
          type="text"
          value={carColor}
          onChange={(e) => setCarColor(e.target.value)}
        /><br />
        <label>Plate Number:  </label>
        <input
          type="text"
          value={carPlate}
          onChange={(e) => setCarPlate(e.target.value)}
        /><br />

    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <p style={{ margin: 0 }}>Checked In:</p>

      <label>
        <input
          type="radio"
          name="checked_in"
          checked={checkedIn === true}
          onChange={() => {
            setCheckedIn(true);
          }}
        />
        Yes
      </label>

      <label>
        <input
          type="radio"
          name="checked_in"
          checked={checkedIn === false}
          onChange={() => {
            setCheckedIn(false);
          }}
        />
        No
      </label>
    </div>

    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <p style={{ margin: 0 }}>Payed:</p>
      <label>
        <input
          type="radio"
          name="payed"
          checked={payed === true}
          onChange={() => {
            setPayed(true);
          }}
        />
        Yes
      </label>

      <label>
        <input
          type="radio"
          name="payed"
          checked={payed === false}
          onChange={() => {
            setPayed(false);
          }}
        />
        No
      </label>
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
