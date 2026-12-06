function Cart({ cart, onRemoveFromCart, onConfirmOrder }) {
  return (
    <div className="cart-container">
      <h2>Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h2>
      {cart.length === 0 ? (
        <div>
          <img src="images/illustration-empty-cart.svg" alt="Empty cart" />
          <p>Your added items will appear here</p>
        </div>
      ) : (
        cart.map((item) => {
          return (
            <div className="cart-item" key={item.id}>
              <div className="item-details">
                <h2>{item.name}</h2>
                <div className="item-info">
                  <h3 className="item-quantity">{item.quantity}x</h3>
                  <h3 className="item-price">@${item.price.toFixed(2)}</h3>
                  <h3 className="item-price-quantity">
                    ${(item.price * item.quantity).toFixed(2)}
                  </h3>
                </div>
              </div>
              <button
                className="delete-btn"
                onClick={() => onRemoveFromCart(item.id)}
              >
                x
              </button>
            </div>
          );
        })
      )}
      {cart.length === 0 ? (
        ""
      ) : (
        <>
          <div className="cart-summary">
            <h3>Order Total</h3>
            <h2>
              $
              {cart
                .reduce((sum, item) => sum + item.price * item.quantity, 0)
                .toFixed(2)}
            </h2>
          </div>
          <div className="cart-details">
            <img
              src="images/icon-carbon-neutral.svg"
              alt="Carbon Neutral"
              aria-hidden="true"
              className="carbon"
            />
            <p>
              This is a <strong>carbon-neutral</strong> delivery
            </p>
          </div>
          <button className="btn-order" onClick={onConfirmOrder}>
            Confirm Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
