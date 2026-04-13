import { deleteReservation } from "../services/crudResServ";


function DeleteReservModal({ pk, onClose, onConfirm }) {
  
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Delete Reservation</h3>

        <p>Are you sure you want to delete this reservation?</p>

        <div className="modal-buttons">
          <button className="btn-delete-confirm" onClick={onConfirm}>
            Yes
          </button>

          <button className="btn-close" onClick={onClose}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteReservModal;
