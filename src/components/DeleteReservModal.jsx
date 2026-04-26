import { useState } from "react";
import { deleteReservation } from "../services/crudResServ";

function DeleteReservModal({ onConfirm, onClose }) {

  const handleDelete = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Delete Reservation</h3>

        <p>Are you sure you want to delete this reservation?</p>

        <div className="modal-buttons">
          <button className="btn-delete-confirm"
          style={{marginRight: "10px"}}
          onClick={handleDelete}>
            Yes
          </button>

          <button className="btn-close"
          style={{margingLeft: "10px"}}
          onClick={onClose}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteReservModal;
