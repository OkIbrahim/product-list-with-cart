import { useState } from "react";
import data from "../../data.json";
import Cart from "./Cart";
import ProductList from "./ProductList";
import OrderModal from "./OrderModal";

function App() {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function handleAddToCart(product) {
    setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
  }

  function handleRemoveFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  function handleUpdateQuantity(productId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function startNewOrder() {
    setCart([]);
    setIsModalOpen(false);
  }

  function confirmOrder() {
    setIsModalOpen(true);
  }

  return (
    <div className="app-container">
      <ProductList
        data={data}
        cart={cart}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
      />
      <Cart
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onConfirmOrder={confirmOrder}
      />

      {isModalOpen && (
        <OrderModal
          cart={cart}
          totalPrice={totalPrice}
          onStartNewOrder={startNewOrder}
          onCloseModal={closeModal}
        />
      )}
    </div>
  );
}

export default App;
