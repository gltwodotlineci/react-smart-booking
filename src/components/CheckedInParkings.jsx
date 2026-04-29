import { useState, useEffect } from "react";
import { fetchParkingPlaces, fetchParkingReservations } from "../services/parkingService";
import { updateReservation } from "../services/crudResServ";
import "./CheckedInParkings.css";

function CheckedInParkings({ onClose, onConfirm }) {
  const [selectedParking, setSelectedParking] = useState(null);
  const [parkings, setParkings] = useState([]);
  const [reservationsMap, setReservationsMap] = useState({});

  const [endDate, setEndDate] = useState("");
  const [paid, setPaid] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [carBrand, setCarBrand] = useState("");
  const [carColor, setCarColor] = useState("");
  const [carPlate, setCarPlate] = useState("");

  const [showConfirm, setShowConfirm] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  function openModal(parkingId) {
    const reservation = reservationsMap[parkingId];

    setSelectedParking(parkingId);
    setErrorMessage(""); // reset error

    if (reservation) {
      setPaid(reservation.payed);
      setCheckedOut(reservation.checked_out);
      setEndDate(reservation.end_date || "");
      setCarBrand(reservation.car_brand || "");
      setCarColor(reservation.car_color || "");
      setCarPlate(reservation.car_plate || "");
    }
  }

  const handleConfirm = async () => {
    try {
      setErrorMessage(""); // reset before request

      const reservation = reservationsMap[selectedParking];
      if (!reservation) return;

      const data = {
        payed: paid,
        checked_out: checkedOut,
        car_brand: carBrand,
        car_color: carColor,
        car_plate: carPlate,
      };

      await updateReservation(selectedParking, reservation.id, data);

      if (onConfirm) onConfirm(data);
      if (onClose) onClose();

      setShowConfirm(false);
      setSelectedParking(null);

    } catch (error) {
      console.error("Update failed:", error);

      setErrorMessage(
        error?.response?.data?.detail ||
        error?.detail ||
        error?.response?.data?.message ||
        error?.message ||
        "An unexpected error occurred"
      );
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const parkingData = await fetchParkingPlaces();
        setParkings(parkingData);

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

      {/* GRID */}
      <div className="parking-grid">
        {parkings
          .filter((p) => reservationsMap[p.pk])
          .map((p) => {
            const reservation = reservationsMap[p.pk];

            return (
              <div
                key={p.pk}
                className="parking-card"
                onClick={() => openModal(p.pk)}
              >
                <h4>Parking Spot: {p.name}</h4>

                <div className="reservation-info">
                  <p><strong>Name:</strong> {reservation.name_res}</p>
                  <p><strong>End date:</strong> {reservation.end_date}</p>
                  <p><strong>Payed:</strong> {reservation.payed ? "Yes" : "No"}</p>
                  <p><strong>Checked out:</strong> {reservation.checked_out ? "Yes" : "No"}</p>
                </div>
              </div>
            );
          })}
      </div>

      {/* UPDATE MODAL */}
      {selectedParking && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedParking(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Parking Update</h3>

            <label>
              Paid:
              <input
                type="checkbox"
                checked={paid}
                onChange={(e) => setPaid(e.target.checked)}
              />
            </label>

            <br />

            <label>
              Checked Out:
              <input
                type="checkbox"
                checked={checkedOut}
                onChange={(e) => setCheckedOut(e.target.checked)}
              />
            </label>

            <br />

            <label>
              End Date:
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </label>

            <br />

            <label>
              Car Brand:
              <input
                type="text"
                value={carBrand}
                onChange={(e) => setCarBrand(e.target.value)}
              />
            </label>

            <br />

            <label>
              Car Color:
              <input
                type="text"
                value={carColor}
                onChange={(e) => setCarColor(e.target.value)}
              />
            </label>

            <br />

            <label>
              Car Plate:
              <input
                type="text"
                value={carPlate}
                onChange={(e) => setCarPlate(e.target.value)}
              />
            </label>

            <br /><br />

            <button onClick={() => {
              setErrorMessage(""); // reset before confirm modal
              setShowConfirm(true);
            }}>
              Update
            </button>

            <button onClick={() => setSelectedParking(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* CONFIRM MODAL */}
      {showConfirm && (
        <div
          className="modal-overlay"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Confirm Update</h3>
            <p>Do you confirm the changes?</p>

            <button onClick={handleConfirm}>
              Yes
            </button>

            <button onClick={() => setShowConfirm(false)}>
              No
            </button>

            {errorMessage && (
              <p style={{ color: "red", marginTop: "10px" }}>
                {errorMessage}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckedInParkings;
