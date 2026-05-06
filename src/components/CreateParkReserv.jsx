import { useState } from "react";
import { createReservation } from "../services/crudResServ";


function CreateParkingModal({ place, start, end, onClose, onConfirm }) {
  const formatForInput = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatHourForInput = (hour) => {
    if (!hour) return "00:00";

    return hour.slice(0, 5);
  }

  const [nameRes, setResName] = useState("");
  const [room, setRoom] = useState("");
  const [startDate, setStartDate] = useState(formatForInput(start));
  const [endDate, setEndDate] = useState(formatForInput(end));
  const [carBrand, setCarBrand] = useState("");
  const [carColor, setCarColor] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [checkedIn, setCheckedIn] = useState(false);
  const [paid, setPaid] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [startHour, setStartHour] = useState(formatHourForInput(place.check_in_time));
  const [endHour, setEndHour] = useState(formatHourForInput(place.check_out_time));

  const handleConfirmCreate = async() => {
    try{
      // Only required validation
      if (!startDate || !endDate || !nameRes) {
        alert("Start and End date and Name are required");
        return;
      }

      // Prepare payload for your API
      const data = {
        parking_place: place.pk,
        name_res: nameRes,
        room: room,
        start_date: startDate+"T" + startHour + ":00Z",
        end_date: endDate +"T" + endHour + ":00Z",
        car_brand: carBrand,
        car_color: carColor,
        car_plate: plateNumber,
        checked_in: checkedIn,
        paid: paid,
        checked_out: checkedOut
      };

        await createReservation(place.pk, data);
        onConfirm(data);
        onClose();
      } catch (error) {
        console.error("Update failed:__ ", error);
      }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <h3>Create your reservation</h3>

        <div className="form-section">

          <p className="form-title">
            <strong>Parking:</strong> {place.name}
          </p>

          <div className="form-row">
            <label>Reservation Name</label>
            <input
              type="text"
              value={nameRes}
              onChange={(e) => setResName(e.target.value)}
              placeholder="Enter your reservation name"
            />
          </div>

          <div className="form-row">
            <label>Room</label>
            <input
              type="text"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              placeholder="Enter your room number"
            />
          </div>

          <div className="form-row">
            <label><strong>From:</strong></label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label><strong>To:</strong></label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label>Car Brand</label>
            <input
              type="text"
              value={carBrand}
              onChange={(e) => setCarBrand(e.target.value)}
              placeholder="Enter your car brand"
            />
          </div>

          <div className="form-row">
            <label>Car Color</label>
            <input
              type="text"
              value={carColor}
              onChange={(e) => setCarColor(e.target.value)}
              placeholder="Enter your car color"
            />
          </div>

          <div className="form-row">
            <label>Plate Number</label>
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              placeholder="Enter your plate number"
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
                checked={paid}
                onChange={(e) => setPaid(e.target.checked)}
              />
              Paid
            </label>
          </div>

          <div className="form-row checkbox-row">
            <label>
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
          <button className="btn-confirm" onClick={handleConfirmCreate}>
            Confirm
          </button>

          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default CreateParkingModal;
