function ProductCard({
  product,
  quantity,
  onAddToCart,
  onIncrement,
  onDecrement,
}) {
  const isInCart = quantity > 0;

  return (
    <div className={`product-container ${isInCart ? "active-border" : ""}`}>
      <img
        src={product.image.desktop}
        alt={product.name}
        className="product-image"
      />
      {!isInCart ? (
        <button className="add-to-cart-btn" onClick={onAddToCart}>
          <span>
            <img src="images/icon-add-to-cart.svg" alt="Add to cart icon" />
          </span>
          <p>Add to Cart</p>
        </button>
      ) : (
        <div className="quantity-controls">
          <button onClick={onDecrement} aria-label="Decrease quantity">
            -
          </button>
          <p>{quantity}</p>
          <button onClick={onIncrement} aria-label="Increase quantity">
            +
          </button>
        </div>
      )}

      <div className="product-details">
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <p>${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;
