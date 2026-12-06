import ProductCard from "./ProductCard";

function ProductList({ data, cart, onAddToCart, onUpdateQuantity }) {
  return (
    <div>
      <h1 className="heading">Desserts</h1>
      <div className="product-list">
        {data.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <ProductCard
              key={product.id}
              product={product}
              quantity={quantity}
              onAddToCart={() => onAddToCart(product)}
              onIncrement={() => onUpdateQuantity(product.id, 1)}
              onDecrement={() => onUpdateQuantity(product.id, -1)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
