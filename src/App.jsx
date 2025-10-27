import { useState } from "react";
import AddItemForm from "./components/AddItemForm";
import CartView from "./components/CartView";

export default function App() {
  const [cart, setCart] = useState([]);

  //manage the cart
  const handleAddItem = (name, quantity, price) => {
    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { name, quantity, price }]);
    }
  };

  //remove the cart
  const handleRemoveItem = (name) => {
    setCart(cart.filter((item) => item.name !== name));
  };

  //clear the cart
  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-4xl p-6">
        <h1 className="text-3xl font-semibold tracking-tight mb-6">
          This is the shopping cart
        </h1>
        <div className="grid gap-6 md:grid-cols-2">
          <AddItemForm onAddItem={handleAddItem} />
          <CartView
            cart={cart}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        </div>
      </div>
    </div>
  );
}
