import { useEffect, useRef } from "react";

function OrderModal({ cart, totalPrice, onStartNewOrder, onCloseModal }) {
  const dialogRef = useRef(null);

  useEffect(function () {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  function handleBackdropClick(e) {
    // Only close if the user clicked the backdrop (the dialog edge), not the inner content
    if (e.target === dialogRef.current) {
      onCloseModal();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-modal"
      onClick={handleBackdropClick}
      onClose={onCloseModal}
    >
      {/* Inner wrapper absorbs clicks inside the modal box */}
      <div className="modal-inner">
        <img src="images/icon-order-confirmed.svg" alt="" />
        <h2>Order Confirmed</h2>
        <p>We hope you enjoy your food!</p>

        <ul className="modal-list">
          {cart.map((item) => (
            <li key={item.name} className="modal-item">
              <img src={item.image.thumbnail} alt={item.name} />
              <div className="modal-item-details">
                <p>{item.name}</p>
                <div className="modal-more-details">
                  <span className="modal-quantity">{item.quantity}x</span>
                  <span className="modal-price">
                    @ ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>

        <div className="modal-total">
          <h3>Order Total</h3>
          <h4>${totalPrice.toFixed(2)}</h4>
        </div>

        <button
          type="button"
          className="btn-start-order"
          onClick={onStartNewOrder}
        >
          Start New Order
        </button>
      </div>
    </dialog>
  );
}

export default OrderModal;
